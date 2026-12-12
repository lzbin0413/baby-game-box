#!/usr/bin/env python3
"""
Mac 本地批量生成宝宝温柔中文语音 MP3 脚本
- 自动解析 www/shared/cards.js（单一真源），生成全部 30 张卡片及相关提示语音到 www/audio/
- 支持两种模式：
    1) edge-tts（默认，推荐）：免费微软神经网络中文温柔音色（默认 zh-CN-XiaoyiNeural，活泼亲切）
    2) macos-say（纯离线兜底）：调用 macOS 自带 say + afconvert/ffmpeg

用法示例：
  pip3 install edge-tts
  python3 scripts/gen_audio.py                 # 默认生成完整语音包（卡片名 + 提问 + 反馈）
  python3 scripts/gen_audio.py --mode basic    # 仅生成 30 个卡片词条 MP3
  python3 scripts/gen_audio.py --engine say    # 纯离线使用 macOS 自带 Tingting 声音
  python3 scripts/gen_audio.py --force         # 强制覆盖已有文件（默认跳过已存在文件，保护爸妈自录音）
"""
import argparse
import asyncio
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CARDS_JS = ROOT / "www" / "shared" / "cards.js"
AUDIO_DIR = ROOT / "www" / "audio"


def parse_cards():
    text = CARDS_JS.read_text(encoding="utf-8")
    matches = re.findall(r"id:\s*'([^']+)'\s*,\s*name:\s*'([^']+)'", text)
    if not matches:
        raise RuntimeError(f"未能从 {CARDS_JS} 解析到卡片数据")
    return matches


def build_tasks(cards, mode):
    tasks = []
    for cid, name in cards:
        tasks.append((f"{cid}.mp3", name))
        if mode == "full":
            tasks.append((f"find_{cid}.mp3", f"{name}在哪里呀？"))
            tasks.append((f"where_{cid}.mp3", f"{name}藏在哪一张呀？"))
            tasks.append((f"this_{cid}.mp3", f"这是{name}哦"))
    if mode == "full":
        tasks.append(("done.mp3", "太棒啦，全部找到啦！"))
    return tasks


async def gen_with_edge_tts(tasks, voice, rate, pitch, force):
    try:
        import edge_tts
    except ImportError:
        print("未安装 edge-tts，请先运行：pip3 install edge-tts")
        print("或者使用纯离线模式：python3 scripts/gen_audio.py --engine say")
        sys.exit(1)

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    generated = 0
    skipped = 0

    for filename, text in tasks:
        out_path = AUDIO_DIR / filename
        if out_path.exists() and not force:
            skipped += 1
            continue
        comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
        await comm.save(str(out_path))
        generated += 1
        print(f"[edge-tts] {filename:22s} <- {text}")

    print(f"\n完成！新生成 {generated} 个，跳过已有 {skipped} 个（输出目录：{AUDIO_DIR}）")


def gen_with_macos_say(tasks, voice, rate_wpm, force):
    if shutil.which("say") is None:
        print("当前系统不支持 macOS say 命令，请改用 --engine edge")
        sys.exit(1)

    has_ffmpeg = shutil.which("ffmpeg") is not None
    has_afconvert = shutil.which("afconvert") is not None
    if not has_ffmpeg and not has_afconvert:
        print("需要 ffmpeg 或 afconvert 来转码音频。")
        sys.exit(1)

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    generated = 0
    skipped = 0

    with tempfile.TemporaryDirectory() as tmpdir:
        for filename, text in tasks:
            out_path = AUDIO_DIR / filename
            if out_path.exists() and not force:
                skipped += 1
                continue

            aiff_path = Path(tmpdir) / "tmp.aiff"
            subprocess.run(["say", "-v", voice, "-r", str(rate_wpm), "-o", str(aiff_path), text], check=True)

            if has_ffmpeg:
                subprocess.run(
                    ["ffmpeg", "-y", "-loglevel", "error", "-i", str(aiff_path), "-b:a", "64k", str(out_path)],
                    check=True,
                )
            else:
                # 无 ffmpeg 时使用 afconvert 输出 AAC 到 m4a 再提示
                m4a_path = out_path.with_suffix(".m4a")
                subprocess.run(
                    ["afconvert", "-f", "m4af", "-d", "aac", str(aiff_path), str(m4a_path)],
                    check=True,
                )
                print(f"[提示] 未检测到 ffmpeg，已输出 {m4a_path.name}；推荐 brew install ffmpeg 或用 edge-tts 直接生成 mp3")

            generated += 1
            print(f"[macos-say] {filename:22s} <- {text}")

    print(f"\n完成！新生成 {generated} 个，跳过已有 {skipped} 个（输出目录：{AUDIO_DIR}）")


def main():
    parser = argparse.ArgumentParser(description="批量生成宝宝游戏盒离线中文语音 MP3")
    parser.add_argument("--engine", choices=["edge", "say"], default="edge", help="语音引擎（默认 edge）")
    parser.add_argument("--mode", choices=["basic", "full"], default="full", help="basic=仅30个词条；full=词条+提问+反馈")
    parser.add_argument("--voice", default=None, help="音色名（edge 默认 zh-CN-XiaoyiNeural；say 默认 Tingting）")
    parser.add_argument("--rate", default="-8%", help="edge-tts 语速微调（默认 -8%%）")
    parser.add_argument("--pitch", default="+4Hz", help="edge-tts 音调微调（默认 +4Hz，更亲切）")
    parser.add_argument("--force", action="store_true", help="覆盖已存在的音频文件（默认保留爸妈自录音）")
    args = parser.parse_args()

    cards = parse_cards()
    tasks = build_tasks(cards, args.mode)
    print(f"已解析 {len(cards)} 张卡片，准备处理 {len(tasks)} 条语音（模式：{args.mode}，引擎：{args.engine}）")

    if args.engine == "edge":
        voice = args.voice or "zh-CN-XiaoyiNeural"
        asyncio.run(gen_with_edge_tts(tasks, voice, args.rate, args.pitch, args.force))
    else:
        voice = args.voice or "Tingting"
        gen_with_macos_say(tasks, voice, 165, args.force)


if __name__ == "__main__":
    main()
