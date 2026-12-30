# 받은 곡을 이음새 없이 도는 배경 음악으로 만든다. 사용: python -I tools/build_bgm.py <이름> <받은 파일(WAV)>
# 결과: prototype/audio/bgm/<이름>.mp3. 받은 원본은 커서 저장소에 넣지 않는다
# 파일 앞뒤에는 한 바퀴의 끝과 처음이 조금씩 더 붙어 있다(MP3가 앞뒤에 넣는 빈틈을 피하려고). 게임은 그 안쪽만 돌린다: autobattle.html의 LOOP
import os, re, subprocess, sys, tempfile
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SR, PRE, POST = 44100, .2, .3
# 이름: (시작 초, 한 바퀴 초, 되돌아간 뒤에도 남길 여운 초)
T = {
 'title': (1.6, 182 * 60 / 72, 1.8),  # 72 BPM, 182박. 마지막 화음이 한 마디 울린 자리에서 첫 류트로 돌아간다
 'map': (.93, 181 * 60 / 65, 2.5),  # 65 BPM, 181박. title과 같은 방식
 'camp': (.43, 196 * 60 / 70, 2),  # 70 BPM, 49마디. title과 같은 방식
 'battle1': (.5, 292 * 60 / 112, 1.5),  # 112 BPM, 73마디. 마무리 직전의 타격이 첫 타격과 겹친다. 1.77초 뒤에 마지막 가락이 나오므로 여운은 그 앞까지
 'boss1': (2.38, 272 * 60 / 100, 2.2),  # 100 BPM, 68마디. 휘몰아치던 곡의 마지막 타격이 장례의 첫 북과 겹친다
}
LUFS, PEAK, EVEN, MAX = -14, -1.5, .4, 4  # 크기 목표, 최고점(dB), 작은 곳과 큰 곳의 차이를 좁히는 정도, 그 한도(dB)


def ff(*a, data=None):
    return subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], input=data, stdout=subprocess.PIPE, check=True).stdout


def lufs(x):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'],
                       input=x.astype('<f4').tobytes(), stderr=subprocess.PIPE, check=True).stderr.decode()
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1])


def even(x):  # 휴대폰에서도 조용한 도입부가 들리게, 6초 단위의 크기 차이만 조금 좁힌다
    w = SR // 10
    p = np.array([(x[i:i + w] ** 2).mean() for i in range(0, len(x), w)])
    k = np.hanning(61); k /= k.sum()
    db = 10 * np.log10(np.convolve(np.pad(p, 30, 'edge'), k, 'valid') + 1e-7)
    g = np.clip((np.median(db) - db) * EVEN, -MAX, MAX)
    return x * 10 ** (np.interp(np.arange(len(x)), np.arange(len(g)) * w + w / 2, g) / 20)[:, None]


name, src = sys.argv[1:3]
start, loop, tail = T[name]
x = np.frombuffer(ff('-i', src, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'), '<f4').reshape(-1, 2).astype(float)
s, n, t = round(start * SR), round(loop * SR), round(tail * SR)
x = even(x[s:s + n + t])
body = x[:n].copy()
ring = x[n:n + t]
body[:len(ring)] += ring * (np.cos(np.linspace(0, np.pi, len(ring))) * .5 + .5)[:, None]  # 끝의 여운을 처음에 겹친다
body *= 10 ** ((LUFS - lufs(body)) / 20)
at = np.arange(-round((PRE + 1) * SR), n + round((POST + 1) * SR)) % n  # 다듬는 동안에는 앞뒤로 1초씩 더 돌린다
with tempfile.TemporaryDirectory() as d:
    f = os.path.join(d, 'a.wav')
    ff('-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', f'aresample=176400,alimiter=limit={10 ** (PEAK / 20):.4f}:attack=5:release=80:level=0:latency=1,aresample={SR}',
       '-c:a', 'pcm_f32le', f, data=body[at].astype('<f4').tobytes())
    out = os.path.join(ROOT, 'prototype/audio/bgm', name + '.mp3')
    ff('-ss', '1', '-t', f'{PRE + n / SR + POST:.6f}', '-i', f, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', out)
print(f"{name}: LOOP에 적을 값 [{PRE},{n / SR:.6f}], {os.path.getsize(out) / 1e6:.1f}MB")
