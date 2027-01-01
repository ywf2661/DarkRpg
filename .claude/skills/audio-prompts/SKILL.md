---
name: audio-prompts
description: Use when writing, fixing or handing over prompts for this game's music or sound effects (ElevenMusic, ElevenLabs, Suno), when a generated track repeats a few seconds or sounds flat, or when the user sends a finished track to put in the game. 배경 음악, BGM, 효과음, 브금 프롬프트, 곡이 단조롭다, 같은 소리만 반복된다, 곡 넣어줘.
---

# 오디오 프롬프트 쓰기

**핵심: 분위기가 아니라 곡의 흐름을 차례대로 적는다.** 무엇으로 시작하고, 언제 무엇이 들어오고, 언제 둘째 주제로 넘어가는지 적어야 곡이 전개된다.

이미 만들어 둔 프롬프트(17곡과 효과음)는 `docs/audio-prompts.md`에 있다. 새로 쓰기 전에 먼저 찾아보고, 고치면 그 문서도 함께 고친다.

## 배경 음악 프롬프트의 틀

영어로, 이 순서로, 600~800자쯤 쓴다.

| 차례 | 적을 것 | 예 |
|---|---|---|
| 1 | `Instrumental only.` | 맨 앞에 |
| 2 | 장르와 쓰임, 빠르기, 조성 | `Dark medieval fantasy title theme for a video game, 72 BPM, in D minor,` |
| 3 | 악기 4~6개 | `for lute, viola, wooden flute, cellos and deep frame drums.` |
| 4 | 시작 | `Start with a solo lute playing a long, winding, mournful melody.` |
| 5 | 다음 악기와 새 가락 | `After eight bars, a viola takes over with a new answering phrase while the cellos move through changing chords.` |
| 6 | 둘째 주제 | `Then deep drums enter and the full ensemble swells into a second, higher, prouder theme led by viola and flute.` |
| 7 | 가라앉거나 변주로 돌아옴 | `Near the end the drums drop away, and lute and flute return to the first melody with a fresh variation.` |
| 8 | 전개를 못 박는 문장 | `The melody keeps developing and the harmony keeps moving.` |
| 9 | 분위기 낱말 셋과 장면 비유 하나 | `Mournful, proud, ominous, like a moonlit graveyard before a sealed stone gate.` |
| 10 | 뺄 소리 | `No vocals, no synths.` |

표의 예를 이으면 게임에 들어간 `title` 프롬프트가 된다. 실제로 72 BPM, 8마디 + 8마디 + 합주 24마디로, 적은 그대로 나왔다.

**쓰임에 따라 바꾸는 곳**

| 쓰임 | 바꾸는 것 |
|---|---|
| 전투, 보스 | 4를 `Start at once with ...`로 시작한다. 칸에 들어가 준비할 때부터 나오므로 앞부분을 가장 자주 듣는다. 7은 `In the middle ... for a few bars, and ... storms back`. 8 앞에 `The energy stays high throughout,` |
| 지도, 야영지 | 10에 `no drums`. 오래 들으므로 `sparse`, `unobtrusive` 같은 낱말을 고른다 |
| 대화 | 8을 `Quiet enough to sit under dialogue, but the melody keeps developing and the harmony keeps moving.`로. 길이는 1분 30초 |

제외 스타일(Exclude styles) 칸에는 모든 곡에 같은 글을 넣는다.

```text
repetitive structure, short loop, drone, vocals, choir, synth, electronic elements, electric guitar, modern drum kit, sound effects
```

## 쓰면 망가지는 말

첫 `title` 프롬프트는 4초짜리 바이올린 가락만 끝없이 되풀이했다. `four-note motif`, `one continuous section`, `constant intensity`, `no intro`, 허디거디 독주를 걷어 내고 흐름을 적자 제대로 된 곡이 나왔다. 한꺼번에 고쳐서 어느 것이 가장 컸는지는 모른다. 표의 나머지는 같은 까닭으로 피하는 말이다.

| 쓰지 않는다 | 대신 |
|---|---|
| `seamless loop`, `game loop`, `one continuous section` | 처음과 끝이 있는 곡으로 만들고, 이음새는 넣을 때 `tools/build_bgm.py`로 만든다 |
| `constant intensity`, `no intro, no outro` | 4~7의 흐름 |
| `four-note motif`, `repeats the same ...`, `never resolving` | `a long, winding melody`, `a new answering phrase` |
| 허디거디나 드론에 선율 맡기기 | 류트, 비올라, 바이올린, 피리 |

이 게임에서 지킬 것:

- 쇠사슬, 가위, 문 두드리는 소리, 열쇠, 발소리를 악기로 쓰지 않는다. 효과음과 헷갈린다.
- 선율은 중간 높이의 악기에 맡긴다. 낮은 저음만 있으면 휴대폰에서 거의 안 들린다.
- 시계 소리는 `ending`에만 쓴다. `gate`(문 앞의 노인)에 넣으면 정체가 드러난다(`docs/design/2026-12-30-gate-talk.md`).
- 다른 곡이나 음악가의 이름을 쓰지 않는다. 내려받기가 막힐 수 있다.

## 사용자에게 건넬 때

- 프롬프트는 대화에 바로 복사할 수 있는 칸으로 준다. 칸마다 곡 이름, 쓰는 곳, 길이, 고를 때 들을 점 한 줄을 한국어로 붙인다.
- **새 방식은 한 곡으로 먼저 시험한다.** 사용자가 들어 보고 좋다고 하면 나머지에 옮긴다. 소리는 직접 들을 수 없으니 됐다고 말하지 말고 물어본다.
- 한 번에 5곡까지. 무료 내려받기가 하루 5곡이다.
- 길이는 Auto가 아니라 **2분**. WAV는 1분에 11.5MB쯤이고 대화창에는 30MB가 넘는 파일이 안 올라간다. 넘으면 M4A나 MP3(256kbps 이상)로 바꿔 받는다. 아이폰은 단축어 「파일 선택 → 미디어 인코딩(오디오만, M4A) → 파일 저장」.

## 사이트와 이용 조건 (2026-12-30에 검색으로 확인, 바뀔 수 있다)

- **elevenmusic.io에서 만든다.** elevenlabs.io의 음악 메뉴는 다른 서비스이고 무료로는 내려받을 수 없다.
- 무료 곡은 크레딧에 「Made with ElevenMusic」을 적으면 상업적으로 쓸 수 있다. `prototype/autobattle.html`의 `CREDIT`에 이미 있다.
- Suno 무료는 개인 용도만 된다. 막히면 Stable Audio 무료(한 달 12곡쯤).
- 무료 요금제나 이용 조건을 새로 추천할 때는 내려받기가 되는지까지 공식 안내에서 확인한다.

## 받은 곡을 넣을 때

1. 빠르기를 잰다. 지금까지 아홉 곡 가운데 여덟은 요청한 BPM 그대로였고 `map`만 66 대신 65였다. 3/4박자로 청한 두 곡(`battle3`, `boss3`)은 4박자로 나왔으니 박자도 함께 잰다. 맞으면 한 바퀴는 `박 수 × 60 / BPM`초다.
2. 돌아갈 자리를 고른다. 끝이 가라앉는 곡은 마지막 화음이 한 마디 울린 자리에서 첫 음으로 돌아간다. 끝까지 센 전투 곡은 마무리 직전의 타격이 나오는 마디 첫 박에서 돌아간다. 그 타격이 처음 타격과 겹친다(`battle1`, `boss1`). 여운은 그다음 소리가 나오기 전까지만 남긴다. 곡 한가운데가 몇 초씩 비면 도구의 `CUT`으로 박에 맞춰 줄이고, 아주 조용한 구간이 길면 `LIFT`로 올린다.
3. `tools/build_bgm.py`의 표에 적고 돌린 뒤, 나온 값을 `autobattle.html`의 `LOOP`에 적고 `music()`이 그 곡을 고르게 한다.
4. 브라우저에서 이음새 앞뒤의 크기와 튀는 소리를 재고, 화면을 오갈 때 맞는 곡이 나오는지 확인한다.

## 효과음

프롬프트와 규칙은 `docs/audio-prompts.md`의 효과음 부분에 있다. 짧고 마른 소리로, 끝에 `Dry, close, no music, no voice, no reverb tail.`을 붙인다. ElevenLabs 효과음의 프롬프트는 아직 시험해 보지 않았고, 무료로 만든 효과음을 게임에 써도 되는지도 확인하지 못했다. 지금 게임의 효과음은 거의 Kenney의 CC0 소리다(`tools/build_sfx.py`).
