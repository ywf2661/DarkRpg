# 배경 음악과 효과음 프롬프트

배경 음악은 ElevenMusic(https://elevenmusic.io), 효과음은 ElevenLabs의 효과음 만들기로 뽑는다. 넣을 때 파일 이름은 아래 이름을 그대로 쓴다.

## 배경 음악 (`prototype/audio/bgm/<이름>.mp3`)

고침: 2026-12-30. Suno는 무료로 만든 곡을 공개하는 게임에 쓰기 어려워 ElevenMusic으로 바꾸고, 10곡을 17곡으로 늘려 모두 다시 썼다.

### 만드는 법

- **`elevenmusic.io`에서 만든다.** `elevenlabs.io`의 음악 메뉴는 다른 서비스이고, 거기서는 무료로 내려받을 수 없다. 계정과 요금제도 따로다.
- 처음에는 **한 곡만 만들어 내려받아지는지부터** 확인한다.
- 프롬프트 하나가 한 곡이다. 칸 하나를 통째로 붙이면 된다. 뺄 소리까지 안에 들어 있다.
- Instrumental 스위치가 보이면 켠다. 길이는 제목 옆에 적힌 초로 맞춘다.
- 원하지 않는 소리가 계속 섞이면 제외 스타일(Exclude styles)에 아래 글을 넣는다.

```text
vocals, choir, humming, synth, electronic elements, electric guitar, modern drum kit, heroic brass, sound effects, abrupt ending
```

- 음량이 고른 구간이 60초쯤만 있으면 된다. 넣을 때 그 구간을 잘라 이음새 없이 돌게 만든다.
- 고를 때는 **휴대폰 스피커로** 들어 본다. 선율이 안 들리면 다른 것을 고른다.
- 무료는 하루에 25곡을 만들고 5곡을 내려받을 수 있다(https://elevenmusic.io/pricing). 여러 번 만들어 들어 보고, 고른 것만 내려받는다. 첫 번째 묶음이 꼭 5곡이다.

### 이용 조건 (2026-12-30에 검색으로 확인. 약관 원문은 직접 열어 보지 못했다)

- 무료로 만든 곡도 「Made with ElevenMusic」을 적으면 상업적으로 쓸 수 있다. 스포티파이 같은 음원 사이트에는 올릴 수 없다: https://elevenmusic.io/faq
- 게임을 콕 집어 말한 안내는 찾지 못했다. 만들기 전에 약관을 확인하고 화면을 저장해 둔다.
- **크레딧에 「Made with ElevenMusic」을 적어야 한다.** 곡을 넣을 때 `prototype/autobattle.html`의 `CREDIT`에서 「음악」 줄을 함께 고친다.
- 막히면 Stable Audio(https://stableaudio.com)를 쓴다. 무료는 한 달에 12곡쯤이고, 게임의 배경 음악으로 써도 된다고 공식 안내에 적혀 있다: https://kb.stability.ai/knowledge-base/stable-audio-commerical-and-usage-licensing

### 프롬프트를 고칠 때 지킬 것

- **효과음과 헷갈리는 소리를 넣지 않는다.** 쇠사슬, 가위, 문 두드리는 소리, 열쇠, 발소리는 게임의 효과음과 겹친다.
- **선율은 바이올린, 류트, 피리처럼 중간 높이의 악기에 맡긴다.** 낮은 저음만 있으면 휴대폰에서 거의 안 들린다.
- 「내려가는 네 음」은 `title` `map` `boss1` `defeat` `ending`을 묶는 선율이다. 글만으로는 곡마다 똑같은 선율이 나오지 않는다.
- 다른 곡이나 음악가의 이름을 쓰지 않는다.

### 게임에 넣을 때

지금 게임은 파일이 셋뿐이다: `dungeon1`(전투가 아닌 모든 화면), `battle1`(보스가 아닌 모든 전투), `finalboss`(모든 보스). 결과 화면에서는 전멸하거나 원정이 끝나면 음악이 멈춘다. 새 곡을 넣을 때 `music()`이 화면과 스테이지, 정예, 대화를 보고 곡을 고르게 바꾼다.

### 첫 번째로 만들 곡

지금 있는 세 곡을 바꾸고, 첫 화면과 야영지를 따로 떼어 낸다.

#### `title` 첫 화면 · 90초

달밤의 묘지, 닫힌 문 앞에 등을 맞댄 네 사람

```text
Instrumental only. Dark medieval fantasy title theme, 63 BPM, in D minor. A solo hurdy-gurdy plays a slow falling four-note motif, answered by plucked lute and a lone viola, over a soft frame drum like a distant heartbeat. A moonlit graveyard before a sealed stone gate, four strangers standing back to back. Mournful, proud, ominous. Acoustic instruments, dry close recording. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `map` 출전 준비 · 지도 · 90초

가장 오래 듣는 곡. 튀지 않게 비워 둔다

```text
Instrumental only. Dark medieval fantasy exploration music, 60 BPM, in D minor. Fingerpicked lute repeats a short falling four-note motif over soft bowed viola, with a quiet wooden flute phrase now and then. Weary travellers studying a map by candlelight. Sparse, patient, unobtrusive. Acoustic instruments, dry close recording. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `camp` 야영지 · 90초

유일하게 숨 돌리는 곳

```text
Instrumental only. Quiet medieval campfire music, 66 BPM, in F major with minor turns. Warm lute and low wooden recorder trade a simple lullaby-like tune with gentle viola underneath. Tired survivors resting, wary but still alive. Tender, small, human, a little hopeful. Acoustic instruments, dry close recording. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `battle1` 1스테이지 전투 · 회랑으로 가는 길 · 90초

묘지에서 일어난 해골들

```text
Instrumental only. Grim medieval battle music, 108 BPM, in D minor. Fast dry frame drums and wooden percussion, short aggressive cello strokes, a scraping fiddle playing a macabre folk dance melody over a hurdy-gurdy drone. Skeletons rising in a cold moonlit graveyard. Tense, rhythmic, desperate. Acoustic instruments, dry close recording. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `boss1` 1스테이지 보스 · 망자의 군주 · 90초

정중한 장례가 전투로 바뀐다. `lord`와 같은 오르간

```text
Instrumental only. Dark ritual boss battle music, 96 BPM, in C minor. A pipe organ plays a stately, cruel funeral theme built on a falling four-note motif, driven by huge war drums and tremolo cellos, with a biting solo violin on top. A courteous necromancer conducting an army of the dead. Solemn, merciless, grand. Acoustic instruments. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

### 두 번째 · 2~4스테이지

#### `battle2` 2스테이지 전투 · 가라앉은 성문 · 90초

뚫리지 않는 방패

```text
Instrumental only. Heavy medieval marching battle music, 92 BPM, in E minor. Deep field drums in a relentless march, low trombones and a stubborn cello ostinato, a harsh shawm crying the melody above. A wall of shields blocking a sunken stone gatehouse. Pressure that never gives way. Acoustic instruments, stone hall echo. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `boss2` 2스테이지 보스 · 감시자의 석판 · 90초

깜빡이지 않는 시선과 서약

```text
Instrumental only. Cold, mechanical boss battle music, 84 BPM, in F sharp minor. One relentless repeated string note, stone-heavy drums, dissonant organ clusters, a glassy bowed psaltery playing a strict, unchanging melody. An ancient stone judge that never blinks, punishing every broken oath. Severe, precise, unforgiving. Acoustic instruments. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `battle3` 3스테이지 전투 · 시든 왕궁 정원 · 90초

다시 피는 꽃, 예쁘고 불길한 왈츠

```text
Instrumental only. Unsettling dark waltz battle music in 3/4 time, 116 BPM, in G minor. A detuned music box and harpsichord play a pretty courtly melody over nervous pizzicato strings and a soft frame drum. A royal garden where dead flowers keep blooming again. Beautiful on the surface, rotten underneath. Acoustic instruments, dry close recording. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `boss3` 3스테이지 보스 · 넝쿨진 칼날꽃 · 90초

정원을 놓지 못한 정원사

```text
Instrumental only. Tragic boss battle waltz in 3/4 time, 100 BPM, in B minor. A mourning solo violin soars over surging low strings, rapid harpsichord runs and slow heavy drums. A devoted gardener who cannot stop pruning a garden long dead. Elegant, sorrowful, dangerous. Acoustic instruments. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `battle4` 4스테이지 전투 · 봉쇄된 격리 병동 · 90초

숨 막히는 복도

```text
Instrumental only. Claustrophobic dark battle music, 100 BPM, in C sharp minor. Prepared piano and col legno strings form a nervous, muffled rhythm under thin high violin harmonics, while a bass clarinet creeps through a narrow melody. A sealed plague ward with someone still locked inside. Paranoid, airless, feverish. Acoustic instruments, dry close recording. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `boss4` 4스테이지 보스 · 열쇠 두른 간수 · 90초

서두르지 않는 추격

```text
Instrumental only. Slow, inevitable boss battle music, 76 BPM, in D minor. Heavy plodding drums, deep double basses and muted trombones, while a small lonely music box phrase keeps returning above them. A dutiful jailer still guarding empty rooms. Crushing, patient, deeply sad. Acoustic instruments. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `elite` 정예 전투 (모든 스테이지) · 90초

특성을 가진 하나가 무리에 섞여 있다

```text
Instrumental only. Urgent medieval duel music, 126 BPM, in D minor. Pounding frame drums, fiddle and viola in fierce rapid unison, nasal shawm stabs, galloping cello. One marked enemy far stronger than the rest. Dangerous, breathless, savage. Acoustic instruments, dry close recording. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

### 세 번째 · 대화와 결말

대화 곡은 글을 읽는 동안 깔리므로 전투 곡보다 조용해야 한다.

#### `talk` 1스테이지 입장 대화 · 60초

서로 못 믿는 네 사람

```text
Instrumental only. Tense medieval dialogue underscore, 70 BPM, in A minor. Plucked psaltery and pizzicato viola in short uneasy phrases, a low wooden recorder murmuring between them. Strangers who do not trust each other entering a graveyard at night. Suspicious, dry, with faint gallows humor. Quiet background music, acoustic instruments. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `lord` 1스테이지 보스 앞 대화 · 망자의 군주 · 60초

장의사처럼 정중하게 이름을 묻는다. `boss1`과 같은 오르간

```text
Instrumental only. Courteous, sinister dialogue underscore, 54 BPM, in C minor. A small chamber organ plays a slow, polite funeral minuet, a single cello answering slightly out of tune. An undertaker beside blank gravestones, gently asking for your name. Calm, formal, chilling. Quiet background music, acoustic instruments. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `gate` 2스테이지 입장 대화 · 문 앞의 노인 · 60초

참말만 하는 노인. **시계 소리를 넣지 않는다**(정체를 숨기는 규칙, `docs/design/2026-12-30-gate-talk.md` 3장)

```text
Instrumental only. Still, mysterious medieval underscore, 50 BPM, in D Dorian. A bowed psaltery holds long notes while a soft harp repeats the same five notes, never resolving. An old beggar beside a stone gate who speaks only the truth, and nobody understands. Timeless, kind, infinitely sad. Quiet background music, acoustic instruments. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `defeat` 전멸 · 60초

모두 쓰러진 뒤의 묘지

```text
Instrumental only. Bare medieval lament, 48 BPM, in D minor. A solo viola slowly plays a falling four-note motif, a single lute answering with long held notes. An empty graveyard after everyone has fallen, unmarked graves in the cold. Desolate, quiet, resigned. Acoustic instruments, dry close recording. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
```

#### `ending` 4스테이지 클리어 · 귀환 · 90초

「더 아래에서 시계 소리가 들린다」. 시계처럼 뜯는 박자는 여기에만 쓴다

```text
Instrumental only. Bittersweet medieval ending theme, 58 BPM, in D minor drifting to F major. Lute and wooden recorder carry a falling four-note motif over warm strings, while a quiet clock-like plucked pulse never stops underneath. Survivors at the edge of something deeper. Relieved, weary, uneasy. Acoustic instruments. One continuous section at a steady tempo and constant intensity, starting immediately, with no intro, no outro and no fade. No vocals, no choir, no synths, no electric guitar, no modern drum kit, no sound effects.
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
