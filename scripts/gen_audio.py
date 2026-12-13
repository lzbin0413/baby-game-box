#!/usr/bin/env python3
"""
批量生成全套离线中文语音 MP3 + 自动刷新 www/audio/manifest.js
- 自动扫描 www/modules/packs/pack-*.js（全部内容包插件 186 张卡片 + clue 谜面 + 16 组互动反应配方）及系统交互提示音
- 默认 --engine auto：优先用微软 edge-tts 温柔中文女声（带 3 次重试），遇限流自动降级 gTTS，确保 100% 出声不缺片
- 默认跳过已存在文件，保护爸爸妈妈自己录制的 MP3

用法：
  pip3 install edge-tts gTTS
  python3 scripts/gen_audio.py                 # 自动生成全套离线中文 MP3 + manifest.js
  python3 scripts/gen_audio.py --manifest-only # 放入爸妈自录音后刷新索引
  python3 scripts/gen_audio.py --engine say    # macOS 纯离线兜底
"""
import argparse
import asyncio
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PACKS_DIR = ROOT / "www" / "modules" / "packs"
CARDS_JS = ROOT / "www" / "shared" / "cards.js"
AUDIO_DIR = ROOT / "www" / "audio"
MANIFEST_JS = AUDIO_DIR / "manifest.js"

SYSTEM_PROMPTS = [
    ("done.mp3", "太棒啦，全部找到啦！"),
    ("done_guess.mp3", "太棒啦，全部猜完啦！"),
    ("flip_free.mp3", "翻好啦，猜猜看！"),
    ("flip_strict.mp3", "翻好啦，猜猜第一张是什么！"),
    ("order_1.mp3", "从第一张开始猜哦！"),
    ("order_2.mp3", "从第二张开始猜哦！"),
    ("order_3.mp3", "从第三张开始猜哦！"),
    ("order_4.mp3", "从第四张开始猜哦！"),
    ("order_5.mp3", "从第五张开始猜哦！"),
    ("order_6.mp3", "从第六张开始猜哦！"),
    ("voice_on.mp3", "声音打开啦！"),
    ("shuffle_start.mp3", "看好卡片要动啦，眼睛盯紧哦！"),
    ("shuffle_done.mp3", "停好啦，猜猜它们都是谁呀！"),
    ("rest_time.mp3", "小眼睛玩累啦，我们看看远处休息一会儿吧！"),
    ("daily_limit.mp3", "今天已经玩够啦，小眼睛要休息，明天再来玩吧！"),
    ("fish_start.mp3", "挥挥小手移动鱼钩，一起来钓小鱼吧！"),
    ("fish_bite.mp3", "咬钩啦！快抬手拉起来！"),
    ("fish_bucket_full.mp3", "太棒啦，小水桶装满啦！"),
    ("catch_goldfish.mp3", "哇，钓到一条红色的小金鱼！"),
    ("catch_bluefish.mp3", "哇，钓到一条蓝色的小热带鱼！"),
    ("catch_yellowfish.mp3", "哇，钓到一条黄色的小丑鱼！"),
    ("catch_crab.mp3", "哇，钓到一只挥着钳子的小螃蟹！"),
    ("catch_octopus.mp3", "哇，钓到一只八条腿的粉章鱼！"),
    ("catch_starfish.mp3", "哇，钓到一颗黄色的小海星！"),
    ("catch_turtle.mp3", "哇，钓到一只绿壳小海龟！"),
    ("catch_whale.mp3", "哇，钓到一只蓝白小鲸鱼！"),
    ("freeze_start.mp3", "咚咚咚！花鼓响起来，挥挥小手跳跳舞！"),
    ("freeze_stop.mp3", "定！变成小木头人，一动不动哦！"),
    ("freeze_move.mp3", "动了一下下，再稳住站好哦！"),
    ("freeze_pass.mp3", "真厉害，稳稳定住啦！"),
    ("freeze_done.mp3", "太棒啦，你是定身小达人！"),
    ("sort_start_cat.mp3", "多宝阁整理时间到，把宝贝送回对应的格子吧！"),
    ("sort_rule_switch.mp3", "叮当！规矩变变变，注意看新的分法哦！"),
    ("sort_rule_color.mp3", "新规矩来啦，现在按颜色分一分！"),
    ("sort_rule_cat.mp3", "新规矩来啦，现在按种类分一分！"),
    ("sort_rule_reverse.mp3", "反转挑战来啦！大宝贝进小格，小宝贝进大格！"),
    ("sort_done.mp3", "太棒啦，多宝阁收拾得整整齐齐！"),
    ("music_listen.mp3", "仔细听好五音，等会跟着敲出来哦！"),
    ("music_pass.mp3", "太棒啦，敲得真好听，你是小小乐师！"),
    ("music_retry.mp3", "差一点点哦，我们再听一遍吧！"),
    ("puppet_match_q.mp3", "看看皮影幕布上的黑影子，猜猜它是谁呀？"),
    ("puppet_puzzle_q.mp3", "哪一片能拼成完整的图案呀？"),
    ("story_start.mp3", "看看这三幅画，按先、再、最后的顺序排一排吧！"),
    ("story_retry.mp3", "再想想，哪一步应该先发生呀？"),
    ("story_flower_grow_1.mp3", "先在暖暖的泥土里，埋下一颗小种子！"),
    ("story_flower_grow_2.mp3", "再淋上清凉小雨滴，钻出两片绿嫩芽！"),
    ("story_flower_grow_3.mp3", "最后长大开花，开出香喷喷的大粉花！"),
    ("story_rain_rainbow_1.mp3", "先是天边飘来厚厚的灰乌云！"),
    ("story_rain_rainbow_2.mp3", "再哗啦啦下起凉爽的小雨滴！"),
    ("story_rain_rainbow_3.mp3", "最后雨停太阳出来，天上挂起大彩虹！"),
    ("story_bird_grow_1.mp3", "先在暖暖的鸟窝里，躺着一颗白鸟蛋！"),
    ("story_bird_grow_2.mp3", "再咔嚓裂开蛋壳，钻出毛茸茸小雏鸟！"),
    ("story_bird_grow_3.mp3", "最后长出大翅膀，自由飞上蓝蓝的天空！"),
    ("story_farm_harvest_1.mp3", "先在春天的水田里，插下一排绿秧苗！"),
    ("story_farm_harvest_2.mp3", "再到了秋天，田野长满金黄大麦穗！"),
    ("story_farm_harvest_3.mp3", "最后收割煮成一碗热腾腾的香米饭！"),
    ("story_brush_teeth_1.mp3", "先在小牙刷上，挤出一点点香牙膏！"),
    ("story_brush_teeth_2.mp3", "再上上下下认真刷，刷出好多白泡泡！"),
    ("story_brush_teeth_3.mp3", "最后漱漱口，露出亮闪闪的白牙笑脸！"),
    ("story_steam_bun_1.mp3", "先把软软的白面团，揉得圆圆鼓鼓的！"),
    ("story_steam_bun_2.mp3", "再放进竹蒸笼，冒出白白的热蒸汽！"),
    ("story_steam_bun_3.mp3", "最后揭开盖子，端出白白胖胖的大包子！"),
    ("story_paper_boat_1.mp3", "先准备一张方方正正的蓝彩纸！"),
    ("story_paper_boat_2.mp3", "再沿着虚线折呀折，折成尖尖小纸船！"),
    ("story_paper_boat_3.mp3", "最后轻轻放进水里，小纸船快乐漂呀漂！"),
    ("story_snowman_day_1.mp3", "先在冬天雪地里，滚出两个白白大雪球！"),
    ("story_snowman_day_2.mp3", "再叠在一起戴红帽，堆出可爱大雪人！"),
    ("story_snowman_day_3.mp3", "最后春天大太阳照呀照，雪人化成小水洼！"),
    ("flower_full.mp3", "太棒啦，今天集满五朵小红花啦，小眼睛该休息咯！"),
    ("count_pass.mp3", "太棒啦，数得真准！"),
    ("count_retry.mp3", "再仔细数一数、比一比哦！"),
    ("count_match_q.mp3", "数一数盘子里有几个，找找下面的数字朋友吧！"),
    ("cmp_big.mp3", "哪一个苹果更大呀？"),
    ("cmp_small.mp3", "哪一个皮球更小呀？"),
    ("cmp_tall.mp3", "哪一棵大树更高呀？"),
    ("cmp_short.mp3", "哪一座积木塔更矮呀？"),
    ("cmp_long.mp3", "哪一支铅笔更长呀？"),
    ("cmp_more.mp3", "哪一边的小星星更多呀？"),
    ("feed_1.mp3", "请喂它一个好吃的吧！"),
    ("feed_2.mp3", "请喂它两个好吃的吧！"),
    ("feed_3.mp3", "请喂它三个好吃的吧！"),
    ("feed_4.mp3", "请喂它四个好吃的吧！"),
    ("feed_5.mp3", "请喂它五个好吃的吧！"),
    ("fish_jump_start.mp3", "移动身体靠近小鱼，咬钩了就跳起来拉大鱼哦！"),
    ("fish_jump_pull.mp3", "咬钩啦，快跳起来拉大鱼！"),
    ("bubble_start.mp3", "戳破泡泡，一起来数一数有几个吧！"),
    ("bubble_paint.mp3", "用小手指把大数字涂满彩色吧！"),
    ("bubble_done.mp3", "太棒啦，大数字涂得好漂亮！"),
    ("sleep_start.mp3", "天黑啦，快盖好被子闭上眼睛不要动，不然小老虎会听见哦！"),
    ("sleep_tiger_step1.mp3", "嘘！小老虎听见动静走过来啦，快躺好别动哦！"),
    ("sleep_tiger_step2.mp3", "小老虎走到窗台看啦，快闭上眼睛不要动！"),
    ("sleep_tiger_catch.mp3", "嗷呜，抓到一只没睡觉的小调皮，挠挠痒痒，快躺好别动哦！"),
    ("sleep_done.mp3", "宝宝真乖，已经安安静静睡着啦，晚安！"),
    ("door_knock_mom.mp3", "小兔子乖乖，把门开开，妈妈买胡萝卜回来啦！"),
    ("door_good_mom.mp3", "太棒啦！是兔妈妈回来啦，快抱一抱！"),
    ("door_wrong_mom.mp3", "哎呀，那是兔妈妈呀，看看长长的白耳朵，快给妈妈开门吧！"),
    ("door_knock_dad.mp3", "小兔子乖乖，爸爸下班回来啦，快给爸爸开门吧！"),
    ("door_good_dad.mp3", "太棒啦！兔爸爸带着大红苹果回来啦！"),
    ("door_wrong_dad.mp3", "哎呀，是戴草帽的兔爸爸回来啦，快给爸爸开门吧！"),
    ("door_knock_wolf.mp3", "小兔子乖乖，快把门开开，我是大灰狼！"),
    ("door_good_wolf.mp3", "真聪明！大灰狼敲门绝对不能开，你保护好自己啦！"),
    ("door_wrong_wolf.mp3", "哎呀，门外是大灰狼呀！大灰狼敲门不能开哦，快锁紧大门！"),
    ("door_knock_candy_fox.mp3", "小朋友快开门，我给你吃好多大糖果！"),
    ("door_good_candy_fox.mp3", "真棒！陌生人拿糖果诱惑也不能开门哦！"),
    ("door_wrong_candy_fox.mp3", "哎呀，那是拿着糖果的陌生大狐狸！不能贪吃糖果开门哦，快锁门！"),
    ("door_knock_grandma.mp3", "乖乖呀，外婆来给你送香喷喷的大包子啦！"),
    ("door_good_grandma.mp3", "太棒啦！外婆进来一起吃热包子咯！"),
    ("door_wrong_grandma.mp3", "哎呀，是戴眼镜的外婆回来啦，快请外婆进来吧！"),
    ("door_knock_bear_friend.mp3", "小兔子，我是你的好朋友小熊，一起拍皮球吧！"),
    ("door_good_bear_friend.mp3", "欢迎好朋友小熊，我们一起玩皮球！"),
    ("door_wrong_bear_friend.mp3", "是好朋友小熊抱着皮球来玩啦，可以给他开门哦！"),
    ("door_knock_cat_friend.mp3", "喵喵，我是好朋友小花猫，一起玩小风车呀！"),
    ("door_good_cat_friend.mp3", "太棒啦！小花猫拿着漂亮风车来啦！"),
    ("door_wrong_cat_friend.mp3", "是好朋友小花猫呀，快开门一起玩风车吧！"),
    ("door_knock_storm.mp3", "呼呼呼，外面下大雨打雷啦，大风吹进来咯！"),
    ("door_good_storm.mp3", "真机灵！外面刮大风下大雨，把门关紧紧不着凉！"),
    ("door_wrong_storm.mp3", "呼呼呼，外面在下大雨刮大风呢，快把门关紧吧！"),
    ("door_knock_wolf_disguise.mp3", "快把门开开，我是兔妈妈呀，哎呀别看我的灰尾巴！"),
    ("door_good_wolf_disguise.mp3", "哇，火眼金睛！识破了露出灰尾巴的伪装大灰狼！"),
    ("door_wrong_wolf_disguise.mp3", "仔细看猫眼！它露出大灰尾巴和尖牙齿啦，是大灰狼伪装的，快锁门！"),
    ("door_knock_stranger_boar.mp3", "快把门打开，我是路过的陌生人！"),
    ("door_good_stranger_boar.mp3", "太聪明啦！不认识的陌生人敲门绝对不能开！"),
    ("door_wrong_stranger_boar.mp3", "哎呀，那是戴墨镜的陌生大野猪，大人不在家不能给陌生人开门哦！"),
    ("welcome.mp3", "你好呀宝宝，欢迎来到宝宝游戏盒！"),
]


def parse_cards():
    pattern = re.compile(
        r"id:\s*'([^']+)'\s*,\s*name:\s*'([^']+)'[\s\S]*?speech:\s*'([^']*)'(?:\s*,\s*clue:\s*'([^']*)')?"
    )
    seen = set()
    matches = []

    pack_files = sorted(
        p for p in PACKS_DIR.glob("pack-*.js") if p.name != "pack-reactions.js"
    ) if PACKS_DIR.exists() else []
    sources = pack_files if pack_files else ([CARDS_JS] if CARDS_JS.exists() else [])

    for src in sources:
        text = src.read_text(encoding="utf-8")
        for cid, name, speech, clue in pattern.findall(text):
            if cid in seen:
                continue
            seen.add(cid)
            matches.append((cid, name, speech, clue or ""))

    if not matches:
        raise RuntimeError(f"未能从 {PACKS_DIR} 或 {CARDS_JS} 解析到卡片数据")
    return matches


def parse_reactions():
    rx_path = PACKS_DIR / "pack-reactions.js"
    if not rx_path.exists():
        return []
    text = rx_path.read_text(encoding="utf-8")
    pattern = re.compile(
        r"id:\s*'([^']+)'[\s\S]*?prompt:\s*'([^']+)'[\s\S]*?resultSpeech:\s*'([^']+)'"
    )
    return pattern.findall(text)


def build_tasks(cards, mode, reactions=None):
    tasks = []
    for item in cards:
        cid, name, speech = item[0], item[1], item[2]
        clue = item[3] if len(item) > 3 else ""
        tasks.append((f"{cid}.mp3", name))
        if speech:
            tasks.append((f"intro_{cid}.mp3", speech))
        if mode == "full":
            tasks.append((f"find_{cid}.mp3", f"{name}在哪里呀？"))
            tasks.append((f"where_{cid}.mp3", f"{name}藏在哪一张呀？"))
            tasks.append((f"this_{cid}.mp3", f"这是{name}哦"))
            if clue:
                tasks.append((f"clue_{cid}.mp3", clue))
    if mode == "full":
        for rid, prompt, res_speech in (reactions or []):
            tasks.append((f"react_q_{rid}.mp3", prompt))
            tasks.append((f"react_res_{rid}.mp3", res_speech))
        tasks.extend(SYSTEM_PROMPTS)
    return tasks


def write_manifest():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    files = sorted(p.name for p in AUDIO_DIR.glob("*.mp3") if p.stat().st_size > 0)
    data = {name: 1 for name in files}
    content = (
        "// 自动生成：记录 www/audio/ 中已打包的离线 MP3 文件\n"
        f"window.AUDIO_MANIFEST = {json.dumps(data, ensure_ascii=False, indent=2)};\n"
    )
    MANIFEST_JS.write_text(content, encoding="utf-8")
    print(f"[manifest] 已写入 {len(files)} 条离线音频索引 -> {MANIFEST_JS}")
    return len(files)


def compress_mp3_sync(mp3_path):
    """若构建环境有 ffmpeg，将纯人声压为 24kbps 单声道 MP3，体积立减约 50%，更新提速一倍"""
    if shutil.which("ffmpeg") is None:
        return
    tmp_path = mp3_path.with_suffix(".small.mp3")
    try:
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(mp3_path), "-ac", "1", "-ar", "22050", "-b:a", "24k", str(tmp_path)],
            check=True,
        )
        if tmp_path.exists() and 0 < tmp_path.stat().st_size < mp3_path.stat().st_size:
            tmp_path.replace(mp3_path)
        elif tmp_path.exists():
            tmp_path.unlink()
    except Exception:
        if tmp_path.exists():
            try: tmp_path.unlink()
            except Exception: pass


def synth_gtts_sync(text, out_path):
    from gtts import gTTS
    tts = gTTS(text=text, lang="zh-CN")
    tts.save(str(out_path))


async def gen_with_auto_or_edge(tasks, voice, rate, pitch, force, allow_gtts_fallback):
    has_edge = True
    try:
        import edge_tts
    except ImportError:
        has_edge = False

    has_gtts = True
    try:
        import gtts  # noqa: F401
    except ImportError:
        has_gtts = False

    if not has_edge and not (allow_gtts_fallback and has_gtts):
        print("请先安装语音库：pip3 install edge-tts gTTS")
        sys.exit(1)

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(12)
    generated = 0
    skipped = 0
    failed = []

    async def synth_one(filename, text):
        nonlocal generated, skipped
        out_path = AUDIO_DIR / filename
        if out_path.exists() and out_path.stat().st_size > 0 and not force:
            skipped += 1
            return

        async with sem:
            if has_edge:
                for attempt in range(3):
                    try:
                        comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
                        await comm.save(str(out_path))
                        if out_path.exists() and out_path.stat().st_size > 0:
                            await asyncio.to_thread(compress_mp3_sync, out_path)
                            generated += 1
                            return
                    except Exception:
                        await asyncio.sleep(0.5 * (attempt + 1))

            if allow_gtts_fallback and has_gtts:
                for attempt in range(3):
                    try:
                        await asyncio.to_thread(synth_gtts_sync, text, out_path)
                        if out_path.exists() and out_path.stat().st_size > 0:
                            await asyncio.to_thread(compress_mp3_sync, out_path)
                            generated += 1
                            return
                    except Exception:
                        await asyncio.sleep(0.7 * (attempt + 1))

            failed.append(filename)

    await asyncio.gather(*(synth_one(fn, txt) for fn, txt in tasks))
    print(f"[audio] 新生成 {generated} 个，跳过已有 {skipped} 个，失败 {len(failed)} 个。")
    if failed:
        print("[audio] 失败清单（前10个）：", failed[:10])


def gen_with_macos_say(tasks, voice, rate_wpm, force):
    if shutil.which("say") is None or shutil.which("ffmpeg") is None:
        print("macos-say 模式需要 macOS 的 say 命令和 ffmpeg（brew install ffmpeg）")
        sys.exit(1)

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    generated = 0
    skipped = 0

    with tempfile.TemporaryDirectory() as tmpdir:
        for filename, text in tasks:
            out_path = AUDIO_DIR / filename
            if out_path.exists() and out_path.stat().st_size > 0 and not force:
                skipped += 1
                continue
            aiff_path = Path(tmpdir) / "tmp.aiff"
            subprocess.run(["say", "-v", voice, "-r", str(rate_wpm), "-o", str(aiff_path), text], check=True)
            subprocess.run(
                ["ffmpeg", "-y", "-loglevel", "error", "-i", str(aiff_path), "-b:a", "64k", str(out_path)],
                check=True,
            )
            generated += 1
    print(f"[macos-say] 完成！新生成 {generated} 个，跳过已有 {skipped} 个。")


def main():
    parser = argparse.ArgumentParser(description="批量生成宝宝游戏盒离线中文语音 MP3 并更新 manifest.js")
    parser.add_argument("--engine", choices=["auto", "edge", "gtts", "say"], default="auto")
    parser.add_argument("--mode", choices=["basic", "full"], default="full")
    parser.add_argument("--voice", default=None)
    parser.add_argument("--rate", default="-8%")
    parser.add_argument("--pitch", default="+5Hz")
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--manifest-only", action="store_true")
    parser.add_argument("--require-audio", action="store_true", help="若最终离线语音数为0则报错退出（供CI校验）")
    args = parser.parse_args()

    if args.manifest_only:
        write_manifest()
        return

    cards = parse_cards()
    reactions = parse_reactions()
    tasks = build_tasks(cards, args.mode, reactions)
    print(f"已解析 {len(cards)} 张卡片 + {len(reactions)} 组互动反应，准备处理 {len(tasks)} 条离线语音（引擎：{args.engine}）...")

    if args.engine == "say":
        gen_with_macos_say(tasks, args.voice or "Tingting", 165, args.force)
    elif args.engine == "gtts":
        AUDIO_DIR.mkdir(parents=True, exist_ok=True)
        for fn, txt in tasks:
            out_path = AUDIO_DIR / fn
            if out_path.exists() and out_path.stat().st_size > 0 and not args.force:
                continue
            synth_gtts_sync(txt, out_path)
    else:
        asyncio.run(
            gen_with_auto_or_edge(
                tasks,
                args.voice or "zh-CN-XiaoyiNeural",
                args.rate,
                args.pitch,
                args.force,
                allow_gtts_fallback=(args.engine == "auto"),
            )
        )

    count = write_manifest()
    if args.require_audio and count < len(cards):
        print(f"错误：离线语音包数量不足（{count} < {len(cards)}），中止打包以避免产出静音 APK。")
        sys.exit(1)


if __name__ == "__main__":
    main()
