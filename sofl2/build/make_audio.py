# -*- coding: utf-8 -*-
"""audio-src/scripts.json -> audio/*.mp3 (edge-tts + ffmpeg).

Elle: pip install edge-tts imageio-ffmpeg && python build/make_audio.py
Metni değişmeyen dosyalar yeniden üretilmez (audio/manifest.json içindeki özet).
Akış hocanın final kaydıyla aynı: giriş, 30 sn soru okuma, diyalog, 30 sn ara, aynı diyalog tekrar.
Diyalog bir kez seslendirilir, ikinci dinlemede aynı ses parçaları kullanılır.
Servis bazen bağlantıyı keser; biten cümleler geçici klasörde saklanır, betik yeniden çalıştırılınca kaldığı yerden sürer.
"""
import asyncio
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile

import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RATE = "-15%"         # hocanın kaydı dakikada ~120-130 kelime
GAP = 0.55            # konuşmacılar arası
READ, BETWEEN = 30, 30
NUM = {1: "one", 2: "two"}


def ffmpeg():
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


FF = ffmpeg()
SEM = asyncio.Semaphore(2)   # servise aynı anda en çok 2 istek; fazlasını reddediyor
CACHE = os.path.join(tempfile.gettempdir(), "sofl2-tts")
os.makedirs(CACHE, exist_ok=True)


async def tts(text, voice):
    path = os.path.join(CACHE, hashlib.sha1(f"{voice}|{RATE}|{text}".encode()).hexdigest() + ".mp3")
    if os.path.exists(path):
        return path
    async with SEM:
        for attempt in range(6):
            try:
                data = b""
                async for chunk in edge_tts.Communicate(text, voice, rate=RATE).stream():
                    if chunk["type"] == "audio":
                        data += chunk["data"]
                if data:
                    with open(path, "wb") as f:
                        f.write(data)
                    return path
            except Exception as e:  # ağ hatası
                print(f"  ! {voice} deneme {attempt + 1}: {type(e).__name__}", file=sys.stderr)
            await asyncio.sleep(2 + 3 * attempt)
    raise RuntimeError(f"TTS başarısız ({voice}): {text[:40]}")   # sessizce başka sese geçme: sesler karışır


def ff(*args):
    subprocess.run([FF, "-hide_banner", "-loglevel", "error", "-y", *args], check=True)


async def build(item, narrator, tmp):
    async def say(name, text, voice):
        mp3, wav = await tts(text, voice), os.path.join(tmp, name + ".wav")
        # baştaki/sondaki sessizliği kırp, konuşmacıların ses düzeyini eşitle
        await asyncio.to_thread(ff, "-i", mp3, "-af",
                                "silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
                                "silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
                                "loudnorm=I=-18:TP=-2:LRA=11", "-ar", "24000", "-ac", "1", wav)
        return wav

    def gap(sec):
        wav = os.path.join(tmp, f"gap{sec}.wav")
        if not os.path.exists(wav):
            ff("-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(sec), wav)
        return wav

    intro = (f"Listening, part {NUM[item['part']]}. In this part, you will hear a conversation. You will then answer the questions. "
             "You will hear the recording twice. You now have 30 seconds to review the questions.")
    first, end, *lines = await asyncio.gather(
        say("intro", intro, narrator),
        say("end", f"That is the end of part {NUM[item['part']]}.", narrator),
        *(say(f"l{i:02d}", text, item["voices"][spk]) for i, (spk, text) in enumerate(item["script"])))
    body = []
    for wav in lines:
        body += [wav, gap(GAP)]
    parts = [gap(0.5), first, gap(READ), *body, gap(BETWEEN), *body, gap(2), end, gap(0.5)]

    lst = os.path.join(tmp, "list.txt")
    with open(lst, "w", encoding="utf8") as f:
        f.writelines("file '%s'\n" % p.replace("\\", "/") for p in parts)
    out = os.path.join(ROOT, item["file"])
    await asyncio.to_thread(ff, "-f", "concat", "-safe", "0", "-i", lst, "-ac", "1", "-b:a", "64k", out)


async def main():
    data = json.load(open(os.path.join(ROOT, "audio-src", "scripts.json"), encoding="utf8"))
    man_path = os.path.join(ROOT, "audio", "manifest.json")
    manifest = json.load(open(man_path)) if os.path.exists(man_path) else {}

    async def one(item):
        key = hashlib.sha1(json.dumps([item, data["narrator"], RATE, GAP, READ, BETWEEN], sort_keys=True).encode()).hexdigest()
        if manifest.get(item["file"]) == key and os.path.exists(os.path.join(ROOT, item["file"])):
            print("aynı:", item["file"])
            return 0
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            await build(item, data["narrator"], tmp)
        manifest[item["file"]] = key
        print("üretildi:", item["file"])
        return 1

    res = await asyncio.gather(*(one(i) for i in data["items"]), return_exceptions=True)
    changed = sum(x for x in res if not isinstance(x, Exception))
    with open(man_path, "w", newline="\n") as f:
        json.dump(manifest, f, indent=1, sort_keys=True)
    print(f"{changed} dosya üretildi.")
    failed = [x for x in res if isinstance(x, Exception)]
    if failed:
        sys.exit("Eksik kaldı, betiği yeniden çalıştır:\n" + "\n".join(map(str, failed)))


asyncio.run(main())
