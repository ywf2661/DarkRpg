# Kenney 소리(CC0)를 겹쳐 게임 효과음을 만든다. 사용: python -I tools/build_sfx.py
# 재료: art/sfx/kenney/*.mp3 → 결과: prototype/audio/sfx/k/<이름><번호>.wav (모노 32kHz)
# 한 소리 = 겹칠 재료들 (파일, 시작 ms, 크기, 빠르기). 빠르기가 1보다 작으면 낮고 묵직해진다
# 같은 이름에 여럿이면 게임이 그때그때 아무거나 고른다. 맞춘 이름은 autobattle.html의 WAV에 적는다
import os, subprocess
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC, OUT = os.path.join(ROOT, 'art/sfx/kenney'), os.path.join(ROOT, 'prototype/audio/sfx/k')
SR, HZ = 44100, 32000
# 이름: (크기 목표, [소리, ...])
R = {
 'swing': (.13, [[('knifeSlice', 0, 1, .85)], [('knifeSlice2', 0, 1, .95)]]),
 'hit': (.30, [[('impactPunch_medium_000', 0, 1, 1), ('chop', 0, .40, .9)],
               [('impactPunch_medium_002', 0, 1, 1), ('chop', 5, .32, .75)],
               [('impactPunch_medium_004', 0, 1, .95), ('bookPlace1', 0, .45, 1)]]),
 'crit': (.38, [[('impactPunch_heavy_000', 0, 1, .95), ('chop', 0, .55, .7), ('impactPlate_heavy_004', 10, .7, .9), ('impactMetal_light_003', 15, .22, .8)],
                [('impactPunch_heavy_002', 0, 1, .9), ('chop', 0, .55, .62), ('impactPlate_heavy_002', 10, .7, .9), ('impactMetal_light_000', 15, .22, .85)]]),
 'bash': (.30, [[('impactPlate_medium_003', 0, 1, .85), ('impactSoft_heavy_000', 0, .7, 1), ('impactMetal_medium_003', 0, .3, .8)],
                [('impactPlate_medium_004', 0, 1, .85), ('impactSoft_heavy_004', 0, .7, 1), ('impactMetal_medium_000', 0, .3, .8)]]),
 'pierce': (.24, [[('impactPunch_medium_001', 0, .9, 1.2), ('chop', 0, .5, 1.3), ('drawKnife3', 0, .25, 1.3)],
                  [('impactPunch_medium_003', 0, .9, 1.2), ('chop', 0, .5, 1.15), ('drawKnife3', 0, .25, 1.5)]]),
 'bow': (.13, [[('impactWood_light_003', 0, .6, 1.4), ('knifeSlice', 0, .7, 1.8)]]),
 'dodge': (.12, [[('cloth1', 0, 1, 1.2)], [('cloth2', 0, 1, 1.15)], [('cloth4', 0, 1, 1.1)]]),
 'block': (.24, [[('impactWood_heavy_003', 0, 1, 1), ('impactPlank_medium_004', 0, .6, 1), ('impactMetal_medium_000', 5, .45, 1.1)]]),
 'death': (.28, [[('impactSoft_heavy_000', 40, 1, .9), ('dropLeather', 0, .8, .9), ('impactPlate_light_001', 60, .3, .8), ('impactPlank_medium_001', 300, .5, .8)],
                 [('impactSoft_heavy_002', 40, 1, .85), ('dropLeather', 0, .8, .8), ('impactPlate_light_004', 70, .3, .75), ('impactPlank_medium_003', 270, .5, .8)]]),
 'dying': (.24, [[('impactPunch_heavy_000', 0, 1, .7), ('impactSoft_heavy_000', 0, .8, .9), ('impactPunch_heavy_001', 270, .65, .8), ('impactPunch_heavy_000', 900, .7, .7), ('impactPunch_heavy_001', 1170, .45, .8)]]),
 'spore': (.17, [[('footstep_snow_002', 0, 1, .75), ('cloth2', 0, .6, 1.4), ('footstep_grass_001', 60, .5, .8)]]),
 'ice': (.24, [[('impactGlass_medium_004', 0, 1, 1), ('footstep_snow_000', 0, .6, 1), ('impactGlass_light_000', 50, .5, 1.3), ('impactGlass_light_003', 110, .4, 1.6), ('impactGlass_light_001', 190, .3, 1.9)]]),
 'taunt': (.24, [[('impactPlate_medium_003', 0, 1, 1), ('impactMetal_medium_000', 0, .4, .9), ('impactPlate_medium_004', 210, 1, 1), ('impactMetal_medium_003', 210, .4, .9)]]),
 'chain': (.17, [[('handleCoins', 0, .7, .7), ('handleCoins2', 40, .6, .6), ('metalLatch', 270, .8, .7), ('impactMetal_medium_003', 270, .6, .8)]]),
 'needle': (.12, [[('drawKnife1', 0, 1, 1.5), ('chip-lay-2', 0, .5, 1)]]),
 'web': (.15, [[('cloth3', 0, 1, 1), ('handleSmallLeather2', 0, .6, .8), ('creak3', 60, .35, 1.4)]]),
 'bloom': (.20, [[('creak1', 0, .5, .75), ('cloth1', 120, 1, .8), ('footstep_grass_001', 330, .8, .8), ('footstep_snow_000', 480, .7, .75)]]),
 'trample': (.24, [[('footstep_grass_002', 0, 1, .8), ('footstep_snow_003', 0, .9, .85), ('impactSoft_medium_000', 0, .6, .8)]]),
 'shears': (.20, [[('drawKnife2', 0, 1, .85), ('knifeSlice2', 0, .5, 1), ('metalLatch', 260, 1, .7), ('impactMetal_medium_000', 260, .5, .9)]]),
 'windup': (.16, [[('creak2', 0, .7, .75), ('dropLeather', 80, .9, .75), ('clothBelt', 0, .4, .9)]]),
 'slam': (.42, [[('impactMining_000', 0, 1, .85), ('impactSoft_heavy_000', 0, 1, .8), ('impactPlank_medium_003', 0, .8, .8), ('impactPlate_heavy_001', 0, .8, .8), ('dice-throw-3', 160, .35, .8)]]),
 'jail': (.30, [[('doorClose_4', 0, .9, .8), ('impactPlate_heavy_000', 90, 1, .8), ('metalLatch', 420, .9, .65), ('impactMetal_medium_000', 420, .7, .75), ('impactWood_heavy_000', 420, .6, .9)]]),
 'unlock': (.24, [[('metalLatch', 0, 1, .7), ('impactPlate_medium_002', 60, .8, .9), ('doorOpen_1', 80, .9, .9)]]),
 'oath': (.28, [[('impactBell_heavy_001', 0, 1, .6), ('impactBell_heavy_000', 0, .6, .5), ('impactMining_003', 0, .6, .8)]]),
 'coin': (.12, [[('chip-lay-2', 0, .7, 1), ('impactMetal_light_002', 0, .8, 1.5)]]),
 'heads': (.14, [[('impactMetal_light_000', 0, 1, 1), ('impactMetal_light_003', 110, 1, 1.2)]]),
 'tails': (.17, [[('chip-lay-3', 0, 1, .8), ('impactWood_light_001', 0, .8, .8), ('impactWood_light_001', 130, .35, .9)]]),
 'chest': (.18, [[('creak3', 0, .7, .8), ('doorOpen_2', 0, .7, 1.1), ('handleCoins', 380, .7, 1), ('handleCoins2', 600, .5, 1)]]),
 'bag': (.13, [[('dropLeather', 0, .8, 1.1), ('handleSmallLeather', 0, .8, 1), ('beltHandle1', 60, .35, .9)]]),
 'learn': (.13, [[('bookFlip2', 0, .7, 1), ('impactBell_heavy_000', 200, .7, 2)]]),
 'page': (.07, [[('bookFlip3', 0, 1, .9)], [('bookFlip2', 0, 1, 1)]]),
 'click': (.05, [[('impactWood_light_000', 0, 1, 1.25)]]),
 'talk': (.045, [[('handleSmallLeather2', 0, 1, 1.1), ('cloth2', 0, .5, 1.5)], [('handleSmallLeather2', 0, 1, 1.25), ('cloth4', 0, .5, 1.5)]]),
 'step': (.09, [[('footstep_snow_002', 0, 1, 1), ('footstep_grass_001', 0, .6, 1), ('footstep_snow_003', 240, .8, .95), ('footstep_grass_002', 240, .5, .95)]]),
}

def resize(x, m):
    """주파수로 늘이고 줄이기: 빠르기를 바꾸거나 표본 수를 바꿀 때"""
    X = np.fft.rfft(x); Y = np.zeros(m // 2 + 1, complex); k = min(len(X), len(Y)); Y[:k] = X[:k]
    return np.fft.irfft(Y, m) * m / len(x)
cache = {}
def load(name):
    if name not in cache:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{SRC}/{name}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
        x = np.frombuffer(raw, np.float32).astype(float); on = np.argmax(np.abs(x) > .02 * np.abs(x).max()); cache[name] = x[max(0, on - 40):]
    return cache[name]
def loud(x):
    """가장 큰 50ms의 세기. 휴대폰 스피커가 못 내는 낮은 소리는 덜 센다"""
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / HZ); y = np.fft.irfft(X * np.clip(f / 200, .25, 1), len(x)); w = HZ // 20
    c = np.concatenate([[0], np.cumsum(np.pad(y, (0, w)) ** 2)]); return np.sqrt((c[w:] - c[:-w]).max() / w)
def build(layers):
    parts = [(int(at * SR / 1000), g * resize(load(n), int(len(load(n)) / rate) // 2 * 2)) for n, at, g, rate in layers]
    y = np.zeros(max(a + len(p) for a, p in parts))
    for a, p in parts: y[a:a + len(p)] += p
    y = resize(y, int(len(y) * HZ / SR) // 2 * 2); end = len(y) - np.argmax(np.abs(y[::-1]) > .004 * np.abs(y).max()); y = y[:end]
    n = min(len(y), HZ // 50); y[-n:] *= np.linspace(1, 0, n); return y
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); total = 0
    for name, (target, variants) in R.items():
        for i, layers in enumerate(variants, 1):
            y = build(layers); y *= min(target / loud(y), 1.25 / np.abs(y).max()); over = np.abs(y).max()  # 짧고 날카로운 소리가 찌그러지지 않게 꼭대기를 묶음
            y = np.where(np.abs(y) > .7, np.sign(y) * (.7 + .28 * np.tanh((np.abs(y) - .7) / .28)), y)  # 튀는 꼭대기만 부드럽게 누름
            f = f'{OUT}/{name}{i}.wav'
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(HZ), '-ac', '1', '-i', '-', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', f], input=(y * 32767).astype('<i2').tobytes(), check=True)
            total += os.path.getsize(f); print(f'{name}{i} {len(y) / HZ:.2f}초 꼭대기 {over:.2f}', end=' | ')
    print(f'\n{sum(len(v) for _, v in R.values())}개, {total // 1024}KB')
