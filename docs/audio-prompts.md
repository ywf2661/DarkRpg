# 배경 음악과 효과음 프롬프트

배경 음악은 ElevenMusic(https://elevenmusic.io), 효과음은 ElevenLabs의 효과음 만들기로 뽑는다. 넣을 때 파일 이름은 아래 이름을 그대로 쓴다.

## 배경 음악 (`prototype/audio/bgm/<이름>.mp3`)

고침: 2026-12-30. Suno는 무료로 만든 곡을 공개하는 게임에 쓰기 어려워 ElevenMusic으로 바꾸고, 10곡을 17곡으로 늘려 모두 다시 썼다.

### 만드는 법

- **`elevenmusic.io`에서 만든다.** `elevenlabs.io`의 음악 메뉴는 다른 서비스이고, 거기서는 무료로 내려받을 수 없다. 계정과 요금제도 따로다.
- 프롬프트 하나가 한 곡이다. 칸 하나를 통째로 붙이면 된다.
- Instrumental 스위치가 보이면 켠다. 길이는 제목 옆에 적힌 대로 맞춘다.
- 제외 스타일(Exclude styles) 칸이 보이면 아래 글을 넣는다.

```text
repetitive structure, short loop, drone, vocals, choir, synth, electronic elements, electric guitar, modern drum kit, sound effects
```

- 곡에 시작과 끝이 있어도 된다. 이음새 없이 돌게 만드는 일은 넣을 때 한다.
- **WAV로 받는다.** 2분이면 23MB쯤이다. 30MB가 넘어 대화창에 안 올라가면 M4A나 MP3(256kbps 이상)로 바꾼다. 악기별로 나눈 파일(stems)은 필요 없다. 게임에 넣을 때 자르고 MP3로 줄인다.
- 고를 때는 **휴대폰 스피커로** 들어 본다. 선율이 안 들리면 다른 것을 고른다.
- 무료는 하루에 25곡을 만들고 5곡을 내려받을 수 있다(https://elevenmusic.io/pricing). 여러 번 만들어 들어 보고, 고른 것만 내려받는다. 첫 번째 묶음이 꼭 5곡이다.

### 이용 조건 (2026-12-30에 검색으로 확인. 약관 원문은 직접 열어 보지 못했다)

- 무료로 만든 곡도 「Made with ElevenMusic」을 적으면 상업적으로 쓸 수 있다. 스포티파이 같은 음원 사이트에는 올릴 수 없다: https://elevenmusic.io/faq
- 게임을 콕 집어 말한 안내는 찾지 못했다. 만들기 전에 약관을 확인하고 화면을 저장해 둔다.
- **크레딧에 「Made with ElevenMusic」을 적어야 한다.** 곡을 넣을 때 `prototype/autobattle.html`의 `CREDIT`에서 「음악」 줄을 함께 고친다.
- 막히면 Stable Audio(https://stableaudio.com)를 쓴다. 무료는 한 달에 12곡쯤이고, 게임의 배경 음악으로 써도 된다고 공식 안내에 적혀 있다: https://kb.stability.ai/knowledge-base/stable-audio-commerical-and-usage-licensing

### 프롬프트를 새로 쓰거나 고칠 때

쓰는 법과 피할 말은 `.claude/skills/audio-prompts/SKILL.md`에 모아 두었다. 이 저장소에서 여는 Claude 세션은 이 스킬을 불러 쓴다.

### 게임에 넣을 때

1. 돌아갈 자리를 정해 `tools/build_bgm.py`의 표에 적고 `python -I tools/build_bgm.py <이름> <받은 WAV>`를 돌린다. 크기를 맞추고, 끝의 여운을 처음에 겹쳐 MP3로 만든다. 받은 원본은 커서 저장소에 넣지 않는다.
2. 도구가 알려 준 값을 `prototype/autobattle.html`의 `LOOP`에 적고, `music()`이 그 곡을 고르게 한다.

지금 게임이 쓰는 파일은 열하나다. 새 곡: `title`(첫 화면), `map`(지도, 입장 대화, 보물, 충원), `camp`(모닥불이 보이는 동안), 전투 곡 `battle1` `battle3` `battle4`와 보스 곡 `boss1` `boss2` `boss3`. 예전 곡: `battle`(2스테이지 전투), `finalboss`(4스테이지 보스). 예전 지도 곡 `dungeon1`은 이제 쓰지 않는다. 전투와 보스 곡은 칸에 들어가 준비할 때부터, 보스 앞 대화 중에도 나온다. 결과 화면에서는 전멸하거나 원정이 끝나면 음악이 멈춘다. `battle2`와 `boss4`는 파일을 넣고 `LOOP`에 적으면 바로 나온다. 정예와 대화의 곡을 넣을 때는 `music()`을 고친다. 다음 곡을 푸는 동안에는 앞 곡이 이어서 나온다.

### 첫 번째로 만들 곡

다섯 곡을 모두 넣었다(2026-12-31).

#### `title` 첫 화면 · 2분 · 넣음 (2026-12-30)

달밤의 묘지, 닫힌 문 앞에 등을 맞댄 네 사람

```text
Instrumental only. Dark medieval fantasy title theme for a video game, 72 BPM, in D minor, for lute, viola, wooden flute, cellos and deep frame drums. Start with a solo lute playing a long, winding, mournful melody. After eight bars, a viola takes over with a new answering phrase while the cellos move through changing chords. Then deep drums enter and the full ensemble swells into a second, higher, prouder theme led by viola and flute. Near the end the drums drop away, and lute and flute return to the first melody with a fresh variation. The melody keeps developing and the harmony keeps moving. Mournful, proud, ominous, like a moonlit graveyard before a sealed stone gate. No vocals, no synths.
```

#### `map` 출전 준비 · 지도 · 2분 · 넣음 (2026-12-31)

가장 오래 듣는 곡. 튀지 않게 비워 둔다

```text
Instrumental only. Quiet dark medieval fantasy exploration music for a video game, 66 BPM, in D minor, for lute, wooden flute, viola and soft cellos. Start with a fingerpicked lute playing a gentle, wandering melody. After eight bars, a wooden flute joins with a new phrase while soft cellos move through changing chords. Then the viola takes a warmer second theme and the lute falls back to a flowing accompaniment. Near the end the viola drops away, and lute and flute return to the first melody with a fresh variation. The melody keeps developing and the harmony keeps moving. Calm, sparse, weary, watchful, like travellers studying a map by candlelight. No vocals, no drums, no synths.
```

#### `camp` 야영지 · 2분 · 넣음 (2026-12-31)

유일하게 숨 돌리는 곳

```text
Instrumental only. Warm medieval campfire music for a video game, 70 BPM, in F major with minor turns, for lute, wooden recorder, viola and cello. Start with a solo lute playing a simple, tender, lullaby-like melody. After eight bars, a low recorder takes over with a new answering phrase while the lute moves through changing chords. Then viola and cello join softly for a second theme that is fuller and a little hopeful. Near the end the strings fade back, and lute and recorder share the first melody with a fresh variation. The melody keeps developing and the harmony keeps moving. Small, human, tired but alive, like survivors resting by a fire. No vocals, no drums, no synths.
```

#### `battle1` 1스테이지 전투 · 회랑으로 가는 길 · 2분 · 넣음 (2026-12-31)

묘지에서 일어난 해골들

```text
Instrumental only. Grim medieval battle music for a video game, 112 BPM, in D minor, for fiddle, viola, cellos, shawm and frame drums. Start at once with fast dry frame drums and driving cellos, then a fiddle enters with a wild, macabre folk dance melody. After eight bars, the viola answers with a new phrase over changing chords. Then heavier drums lead into a second, higher, more desperate theme with fiddle and shawm in harmony. In the middle the cellos take the melody low for a few bars while the drums keep running, and the fiddle storms back with a fresh variation. The energy stays high throughout, the melody keeps developing and the harmony keeps moving. Tense, cold, desperate, like skeletons rising in a moonlit graveyard. No vocals, no synths.
```

#### `boss1` 1스테이지 보스 · 망자의 군주 · 2분 · 넣음 (2026-12-31)

정중한 장례가 전투로 바뀐다. `lord`와 같은 오르간

```text
Instrumental only. Dark ritual boss battle music for a video game, 100 BPM, in C minor, for pipe organ, solo violin, cellos, low brass and huge war drums. Start with the organ playing a stately, cruel funeral theme over slow drum hits. After eight bars, tremolo cellos and full war drums drive in, and a biting solo violin takes over with a new phrase. Then organ and low brass rise into a second, grander theme over changing chords. In the middle the drums pull back while organ and violin trade short phrases, and everything returns at full force with a fresh variation of the first theme. The energy stays high throughout, the melody keeps developing and the harmony keeps moving. Solemn, merciless, grand, like a courteous necromancer conducting an army of the dead. No vocals, no synths.
```

### 두 번째 · 2~4스테이지

네 곡을 넣었다(2027-01-01). `battle2` `boss4` `elite`가 남았다.

#### `battle2` 2스테이지 전투 · 가라앉은 성문 · 2분

뚫리지 않는 방패

```text
Instrumental only. Heavy medieval marching battle music for a video game, 96 BPM, in E minor, for field drums, cellos, trombones, shawm and viola. Start at once with deep field drums in a hard march and cellos in a stubborn, moving bass line. After four bars, a harsh shawm enters with a long, defiant melody. Then trombones answer with a second theme that climbs step by step over changing chords. In the middle the viola carries a darker, lonelier phrase while the drums keep marching, and shawm and trombones return together with a fresh variation. The energy stays high throughout, the melody keeps developing and the harmony keeps moving. Weighty, stubborn, under pressure, like a wall of shields blocking a sunken stone gatehouse. No vocals, no synths.
```

#### `boss2` 2스테이지 보스 · 감시자의 석판 · 2분 · 넣음 (2027-01-01)

깜빡이지 않는 시선과 서약

```text
Instrumental only. Cold, severe boss battle music for a video game, 88 BPM, in F sharp minor, for bowed psaltery, organ, violins, double basses and deep drums. Start with strict, evenly paced plucked strings and stone-heavy drums, then a glassy bowed psaltery enters with a slow, judging melody. After eight bars, dissonant organ chords shift underneath and violins answer with a sharper new phrase. Then a second theme rises, wide and pitiless, with organ and violins together. In the middle it thins to psaltery and double basses, and the full ensemble returns with a fresh variation. The energy stays high throughout, the melody keeps developing and the harmony keeps moving. Precise, ancient, unforgiving, like a stone judge that never blinks. No vocals, no synths.
```

#### `battle3` 3스테이지 전투 · 시든 왕궁 정원 · 2분 · 넣음 (2027-01-01)

다시 피는 꽃, 예쁘고 불길한 왈츠

```text
Instrumental only. Unsettling dark waltz battle music for a video game, in 3/4 time, 120 BPM, in G minor, for harpsichord, music box, violins, cellos and frame drum. Start at once with nervous pizzicato strings and a harpsichord playing a pretty, courtly waltz melody. After eight bars, a slightly detuned music box answers with a new phrase while the chords turn sour. Then violins sweep into a second theme, faster and more dangerous, over a hard frame drum. In the middle the music box is left almost alone for a few bars, and the full waltz whirls back with a fresh variation. The energy stays high throughout, the melody keeps developing and the harmony keeps moving. Beautiful on the surface, rotten underneath, like a royal garden where dead flowers bloom again. No vocals, no synths.
```

#### `boss3` 3스테이지 보스 · 넝쿨진 칼날꽃 · 2분 · 넣음 (2027-01-01)

정원을 놓지 못한 정원사

```text
Instrumental only. Tragic boss battle waltz for a video game, in 3/4 time, 104 BPM, in B minor, for solo violin, harpsichord, low strings and heavy drums. Start with surging low strings and a mourning solo violin playing a long, soaring melody. After eight bars, rapid harpsichord runs enter and the violin answers with a new, sharper phrase. Then heavy drums carry a second theme, higher and more passionate, over changing chords. In the middle the violin is left with quiet harpsichord for a few bars, and the full ensemble returns with a fresh variation of the first melody. The energy stays high throughout, the melody keeps developing and the harmony keeps moving. Elegant, sorrowful, dangerous, like a gardener who cannot stop pruning a garden long dead. No vocals, no synths.
```

#### `battle4` 4스테이지 전투 · 봉쇄된 격리 병동 · 2분 · 넣음 (2027-01-01)

숨 막히는 복도

```text
Instrumental only. Claustrophobic dark battle music for a video game, 104 BPM, in C sharp minor, for bass clarinet, prepared piano, violins, cellos and low drums. Start at once with a nervous prepared piano rhythm and tapping strings, then a bass clarinet enters with a creeping, winding melody. After eight bars, thin high violins answer with a new, feverish phrase over changing chords. Then low drums push into a second theme with cellos and bass clarinet together, louder and more panicked. In the middle it shrinks to piano and a single violin for a few bars, and the full ensemble bursts back with a fresh variation. The energy stays high throughout, the melody keeps developing and the harmony keeps moving. Paranoid, airless, feverish, like a sealed plague ward. No vocals, no synths.
```

#### `boss4` 4스테이지 보스 · 열쇠 두른 간수 · 2분

서두르지 않는 추격

```text
Instrumental only. Slow, inevitable boss battle music for a video game, 80 BPM, in D minor, for double basses, cellos, muted trombones, music box and heavy drums. Start with heavy, plodding drums and a dark, striding melody in the double basses and cellos. After eight bars, a small lonely music box answers with a tender new phrase. Then muted trombones and strings rise into a second theme, crushing and wide, over changing chords. In the middle the drums soften and the music box melody grows into a sad string passage, and the striding theme returns even heavier with a fresh variation. The energy stays high throughout, the melody keeps developing and the harmony keeps moving. Patient, crushing, deeply sad, like a dutiful jailer still guarding empty rooms. No vocals, no synths.
```

#### `elite` 정예 전투 (모든 스테이지) · 2분

특성을 가진 하나가 무리에 섞여 있다

```text
Instrumental only. Urgent medieval duel music for a video game, 132 BPM, in D minor, for fiddle, viola, shawm, cellos and pounding frame drums. Start at once with galloping cellos and pounding drums, then fiddle and viola tear into a fierce, fast melody in unison. After eight bars, a nasal shawm answers with a new, taunting phrase over changing chords. Then a second theme climbs higher, with fiddle and shawm chasing each other. In the middle the drums play alone with short viola stabs for a few bars, and the full ensemble charges back with a fresh variation. The energy stays high throughout, the melody keeps developing and the harmony keeps moving. Dangerous, breathless, savage, like facing one enemy far stronger than the rest. No vocals, no synths.
```

### 세 번째 · 대화와 결말

대화 곡은 글을 읽는 동안 깔리므로 전투 곡보다 조용해야 한다.

#### `talk` 1스테이지 입장 대화 · 1분 30초

서로 못 믿는 네 사람

```text
Instrumental only. Quiet, tense medieval dialogue music for a video game, 76 BPM, in A minor, for psaltery, viola and low wooden recorder. Start with a plucked psaltery playing a short, wary, slightly crooked melody. After eight bars, a low recorder answers with a new phrase while pizzicato viola moves through changing chords. Then the viola plays a darker second theme with the bow. Near the end psaltery and recorder return to the first melody with a dry, faintly humorous variation. Quiet enough to sit under dialogue, but the melody keeps developing and the harmony keeps moving. Suspicious, dry, with gallows humor, like strangers who do not trust each other. No vocals, no drums, no synths.
```

#### `lord` 1스테이지 보스 앞 대화 · 망자의 군주 · 1분 30초

장의사처럼 정중하게 이름을 묻는다. `boss1`과 같은 오르간

```text
Instrumental only. Courteous, sinister dialogue music for a video game, 60 BPM, in C minor, for small chamber organ and solo cello. Start with the organ playing a slow, polite, elegant funeral minuet. After eight bars, a solo cello enters with a new answering phrase, slightly uneasy against the changing organ chords. Then the cello takes a deeper, more threatening second theme while the organ stays perfectly calm. Near the end the minuet returns with a fresh, colder variation. Quiet enough to sit under dialogue, but the melody keeps developing and the harmony keeps moving. Calm, formal, chilling, like an undertaker gently asking for your name. No vocals, no drums, no synths.
```

#### `gate` 2스테이지 입장 대화 · 문 앞의 노인 · 1분 30초

참말만 하는 노인. **시계 소리를 넣지 않는다**(정체를 숨기는 규칙, `docs/design/2026-12-30-gate-talk.md` 3장)

```text
Instrumental only. Still, mysterious medieval dialogue music for a video game, 58 BPM, in D Dorian, for harp, bowed psaltery and soft viola. Start with a harp playing a slow, open, questioning melody. After eight bars, a bowed psaltery answers with a long, high new phrase while the harp moves through changing chords. Then a soft viola brings a warm, very sad second theme. Near the end harp and psaltery return to the first melody with a fresh variation that is left unresolved. Quiet enough to sit under dialogue, but the melody keeps developing and the harmony keeps moving. Timeless, kind, infinitely sad, like an old beggar who speaks only the truth and is never understood. No vocals, no drums, no ticking, no synths.
```

#### `defeat` 전멸 · 1분 30초

모두 쓰러진 뒤의 묘지

```text
Instrumental only. Bare medieval lament for a video game defeat screen, 56 BPM, in D minor, for solo viola, lute and cello. Start with a solo viola playing a long, grieving melody. After eight bars, a lute answers with a quiet new phrase while a cello moves slowly through changing chords. Then viola and cello join in a second theme that rises once and falls away. Near the end the lute is left alone with a fragment of the first melody. The melody keeps developing and the harmony keeps moving. Desolate, quiet, resigned, like a graveyard after everyone has fallen. No vocals, no drums, no synths.
```

#### `ending` 4스테이지 클리어 · 귀환 · 2분

「더 아래에서 시계 소리가 들린다」. 시계처럼 뜯는 박자는 여기에만 쓴다

```text
Instrumental only. Bittersweet medieval ending theme for a video game, 66 BPM, in D minor moving to F major, for lute, wooden recorder, viola and warm strings. Start with a lute playing a tired, tender melody over a soft, clock-like plucked pulse. After eight bars, a recorder takes over with a hopeful new phrase over changing chords. Then viola and warm strings swell into a second theme, relieved and proud. Near the end the strings fade back to lute and the clock-like pulse, and the first melody returns with an uneasy variation. The melody keeps developing and the harmony keeps moving. Relieved, weary, uneasy, like survivors at the edge of something deeper. No vocals, no synths.
```

## 효과음 (`prototype/audio/sfx/<이름>`)

**상태 (2026-12-27):** 38개 중 30개는 Kenney 소리(CC0)를 겹쳐 만들어 넣었다. 재료는 `art/sfx/kenney/`, 만드는 법은 `tools/build_sfx.py`, 결과는 `prototype/audio/sfx/k/`. 여기에 없던 `bag`(가방에 넣음)과 `page`(정비·기록 열기), `talk`(대화 넘기기, 가죽과 천이 스치는 소리), `step`(지도에서 갈 곳 고르기, 두 걸음)도 더했다.
남은 8개: `curse` `heal` `win` `lose`는 예전 파일, `holy` `horn` `fire`는 합성음, `plague`(역병 피해)는 아직 소리가 없다. 아래 프롬프트로 만들면 이 여덟 개부터 바꾼다.

- 길이는 적힌 초로 직접 맞춘다. 반복(Looping)은 끈다.
- 엉뚱한 소리가 나오면 프롬프트 따르기 정도(Prompt influence)를 기본 30%에서 60%쯤으로 올린다.
- 기본 타격 묶음은 자주 들리므로 가장 짧고 담백한 것을 고른다.

### 기본 타격

한 판에 수십 번 들리므로 짧고 담백하게. 이 묶음이 가장 급합니다.

| 이름 | 쓰는 곳 | 초 | 프롬프트 |
|---|---|---|---|
| `swing` | 무기 휘두름 | 0.5 | `Fast swing of a heavy medieval sword cutting the air, short whoosh. Dry, close, no music, no voice, no reverb tail.` |
| `hit` | 맞음 | 0.5 | `Short, meaty hit of a blade on leather armor and flesh, tight punch. Dry, close, no music, no voice, no reverb tail.` |
| `crit` | 치명타, 처형 | 0.9 | `Brutal heavy axe blow, deep low thud with a bone crack and a short metallic ring. Dry, close, no music, no voice, no reverb tail.` |
| `bash` | 둔기, 방패 | 0.6 | `Heavy iron shield slamming into armor, blunt low clang. Dry, close, no music, no voice, no reverb tail.` |
| `pierce` | 찌르기, 화살 맞음 | 0.5 | `Sharp spear thrust piercing leather, quick wet stab. Dry, close, no music, no voice, no reverb tail.` |
| `bow` | 활 쏘기 | 0.5 | `Wooden bow release, string snap and a short arrow whoosh. Dry, close, no music, no voice, no reverb tail.` |
| `dodge` | 회피 | 0.5 | `Quick cloth and leather rustle of a person sidestepping, light air movement. Dry, close, no music, no voice, no reverb tail.` |
| `block` | 방패로 막음 | 0.6 | `Arrow and blade glancing off a thick wooden shield with an iron rim, solid knock. Dry, close, no music, no voice, no reverb tail.` |
| `death` | 쓰러짐 | 1.2 | `Armored body collapsing onto a stone floor, heavy thud and a short rattle of gear. No scream, no music.` |
| `dying` | 빈사 | 1.2 | `One low, failing heartbeat with a short strained breath, muffled and tense. No music.` |

### 기술

마법과 특수 기술의 소리.

| 이름 | 쓰는 곳 | 초 | 프롬프트 |
|---|---|---|---|
| `curse` | 저주 | 1.0 | `Dark curse cast: a low reversed whisper swell ending in a soft hollow impact. No clear words, no music.` |
| `holy` | 성광, 등불 | 1.0 | `Holy light striking: a small bronze bell shimmer over a soft burst of air, warm and short. No melody.` |
| `heal` | 치유 | 1.2 | `Gentle healing spell: soft rising shimmer of glass and breath, warm and calm. No melody.` |
| `spore` | 역병 포자 | 0.8 | `Wet fungus pod bursting with a soft puff of spores, slightly disgusting. Dry, close, no music, no voice, no reverb tail.` |
| `plague` | 역병 피해 | 0.7 | `Thick bubbling and a short sizzling of rotten liquid, sick and quiet. Dry, close, no music, no voice, no reverb tail.` |
| `ice` | 얼어붙은 외침 | 1.0 | `Ice crystals cracking and spreading quickly, with a thin, distant, frozen breath behind. No words, no music.` |
| `horn` | 경적, 앙코르 | 1.2 | `One short, rough blast of an old brass war horn, slightly cracked tone. No melody.` |
| `taunt` | 도발 | 0.8 | `Sword pommel banging twice on an iron shield, challenging. Dry, close, no music, no voice, no reverb tail.` |
| `chain` | 갈고리와 사슬 | 0.8 | `Iron chain thrown out fast and snapping tight, heavy hook catching. Dry, close, no music, no voice, no reverb tail.` |
| `needle` | 바늘, 꿰매기 | 0.6 | `Thin metal needle flicking through the air and pulling thread tight through cloth. Dry, close, no music, no voice, no reverb tail.` |
| `web` | 거미줄 | 0.7 | `Sticky web strands stretching and wrapping around a body, soft and tight. Dry, close, no music, no voice, no reverb tail.` |

### 스테이지의 기믹

봉오리, 가두기, 힘 모으기. 듣기만 해도 무슨 일인지 알아야 합니다.

| 이름 | 쓰는 곳 | 초 | 프롬프트 |
|---|---|---|---|
| `bloom` | 봉오리가 다시 핌 | 1.3 | `Large flower bud tearing open, wet petals unfolding, creaking stem, ominous low swell. No music.` |
| `trample` | 봉오리를 밟음 | 0.6 | `Boot crushing a thick wet flower bulb, crunchy and juicy. Dry, close, no music, no voice, no reverb tail.` |
| `shears` | 정원사의 가위 | 0.7 | `Huge rusty garden shears opening and snapping shut hard, metallic scrape and a heavy snip. Dry, close, no music, no voice, no reverb tail.` |
| `windup` | 곡괭이를 치켜듦 | 1.1 | `Heavy leather and armor straining as a giant lifts a pickaxe overhead, low creak rising in tension. No voice, no music.` |
| `slam` | 곡괭이 내리찍기 | 1.2 | `Huge iron pickaxe smashing into a stone floor, deep boom, cracking rock and falling debris. No music.` |
| `jail` | 병실에 갇힘 | 1.1 | `Heavy iron cell door slamming shut and a thick bolt sliding into place, final and cold. No voice, no music.` |
| `unlock` | 병실 문이 열림 | 1.0 | `Rusty bolt breaking and an iron cell door bursting open. No voice, no music.` |
| `oath` | 서약을 어김 | 1.1 | `Deep stone tablet grinding and one stern low gong hit, cold judgement. No voice, no music.` |

### 화면과 결과

지도, 전리품, 결과 창.

| 이름 | 쓰는 곳 | 초 | 프롬프트 |
|---|---|---|---|
| `coin` | 동전 던지기, 전리품 | 0.8 | `One thick gold coin flicked into the air, bright spinning ring. Dry, close, no music, no voice, no reverb tail.` |
| `heads` | 동전 앞면 | 0.7 | `Lucky gold coin landing with a bright, clean double chime. No melody.` |
| `tails` | 동전 뒷면 | 0.7 | `Coin landing dull and flat on wet wood, disappointing thunk. Dry, close, no music, no voice, no reverb tail.` |
| `levelup` | 강화 배우기 | 1.2 | `Quill scratch on parchment followed by a warm low bell and a rising breath of air. No melody.` |
| `chest` | 보물 상자 | 1.2 | `Old wooden chest with rusty hinges creaking open, a small clink of treasure inside. No music.` |
| `click` | 버튼 | 0.5 | `Tiny soft tap of a wooden token on parchment, very quiet and dry. No reverb.` |
| `fire` | 모닥불 | 3 | `Small campfire crackling at night, soft and close, a few gentle pops. No wind, no music.` |
| `win` | 승리 | 3 | `Short victory sting for a grim medieval game: low drum hit, rising cello and one proud but weary brass chord. Ends cleanly.` |
| `lose` | 전멸 | 4 | `Short defeat sting for a grim medieval game: slow funeral bell, descending low cello, fading into wind. Ends cleanly.` |
