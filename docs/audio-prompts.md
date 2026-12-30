# 배경 음악과 효과음 프롬프트

배경 음악은 Suno, 효과음은 ElevenLabs의 효과음 만들기로 뽑는다. 넣을 때 파일 이름은 아래 이름을 그대로 쓴다.

## 배경 음악 (`prototype/audio/bgm/<이름>.mp3`)

- 직접 만들기(Custom)에서 **Instrumental**을 켜고, 아래 글을 스타일 칸에 붙인다.
- 제외 칸(Exclude Styles)에는 모든 곡에 같은 글을 넣는다.
- 마음에 드는 구간이 60~90초만 있으면 된다. 넣을 때 그 구간을 잘라 이음새 없이 돌게 만든다.
- 지금 게임은 곡이 셋(지도, 전투, 보스)이다. 스테이지별 곡을 넣을 때 `music()`이 스테이지를 보고 고르게 바꾼다.

제외 칸:

```text
vocals, choir, singing, spoken word, electronic, synth, EDM, dubstep, trap, electric guitar, drum kit, pop, epic trailer, uplifting, fade out
```

### `map` 출전 준비 · 지도 (먼저)

가장 오래 듣는 곡. 싸우기 전의 무거운 정적

```text
Instrumental, dark medieval fantasy game music. Slow and sparse, 60 bpm, D minor. A lonely plucked lute repeats a short falling motif over a low bowed cello drone and faint wind. Distant church bell every few bars. Quiet dread, tired travellers, long silences between phrases. Raw, close, dusty recording. Steady loop with no intro and no big ending, even volume from start to finish.
```

### `battle1` 1스테이지 전투 · 회랑으로 가는 길 (먼저)

묘지에서 깨어난 해골들

```text
Instrumental, dark medieval fantasy game music. Driving but grim, 104 bpm, D minor. Dry frame drums and bone-like wooden clicks, short aggressive cello strokes, low hurdy-gurdy drone, a scraping fiddle melody. Cold graveyard at night, skeletons rising. Tense and rhythmic, never heroic. Raw, close, dusty recording. Steady loop with no intro and no big ending, even volume from start to finish.
```

### `boss1` 1스테이지 보스 · 망자의 군주 (먼저)

의식을 치르는 사령술사

```text
Instrumental, dark medieval fantasy game music. Heavy ritual boss battle, 92 bpm, C minor. Huge slow war drums, deep pipe organ chords, tremolo cellos, a tolling funeral bell on the first beat. A cruel, stately four-note theme that keeps returning. Necromancer conducting the dead. Raw, close, dusty recording. Steady loop with no intro and no big ending, even volume from start to finish.
```

### `battle2` 2스테이지 전투 · 가라앉은 성문

방패와 쇠사슬, 물 밑의 돌문

```text
Instrumental, dark medieval fantasy game music. Slow marching battle, 88 bpm, E minor. Iron anvil hits and dragging chains as percussion, low brass swells, stubborn cello ostinato, deep echo of a flooded stone gate. Heavy shields blocking the way, pressure that does not give in. Raw, close, dusty recording. Steady loop with no intro and no big ending, even volume from start to finish.
```

### `boss2` 2스테이지 보스 · 감시자의 석판

깜빡이지 않는 시선과 서약

```text
Instrumental, dark medieval fantasy game music. Cold, watchful boss battle, 84 bpm, F sharp minor. One relentless ticking low string note, stone-like deep drum hits, glassy bowed metal, sudden gaps of silence, dissonant organ clusters. An ancient judge that never blinks. Strict, mechanical, unforgiving. Raw, close, dusty recording. Steady loop with no intro and no big ending, even volume from start to finish.
```

### `battle3` 3스테이지 전투 · 시든 왕궁 정원

다시 피는 꽃, 예쁘고 불길하게

```text
Instrumental, dark medieval fantasy game music. Unsettling waltz battle in 3/4, 112 bpm, G minor. A detuned music box and harpsichord play a pretty garden melody over nervous pizzicato strings, soft frame drum and creaking wood. Once a royal garden, now wrong and rotting. Beautiful on top, sick below. Raw, close, dusty recording. Steady loop with no intro and no big ending, even volume from start to finish.
```

### `boss3` 3스테이지 보스 · 넝쿨진 칼날꽃

정원을 놓지 못한 정원사

```text
Instrumental, dark medieval fantasy game music. Sorrowful boss battle in 3/4, 96 bpm, B minor. A mourning solo violin over surging low strings, metallic shear-like snips as percussion, harpsichord runs, slow heavy drums. A gardener who cannot stop pruning. Tragic, elegant and dangerous. Raw, close, dusty recording. Steady loop with no intro and no big ending, even volume from start to finish.
```

### `battle4` 4스테이지 전투 · 봉쇄된 격리 병동

갇힌 복도, 두드리는 소리

```text
Instrumental, dark medieval fantasy game music. Claustrophobic battle, 100 bpm, C sharp minor. Muffled knocking on wooden doors as the main rhythm, breathing-like bowed bass, thin high violin harmonics, prepared piano notes, slow metal scrapes. A sealed hospital ward where someone is locked in. Paranoid, airless. Raw, close, dusty recording. Steady loop with no intro and no big ending, even volume from start to finish.
```

### `boss4` 4스테이지 보스 · 열쇠 두른 간수

서두르지 않는 발소리와 열쇠 소리

```text
Instrumental, dark medieval fantasy game music. Slow, inevitable boss battle, 80 bpm, D minor. Jingling keys and heavy footsteps as percussion, deep bowed double basses, muted low brass, a small lonely music box phrase that appears and is cut off. A dutiful jailer guarding empty rooms. Crushing and sad. Raw, close, dusty recording. Steady loop with no intro and no big ending, even volume from start to finish.
```

### `camp` 야영지

유일하게 숨 돌리는 곳

```text
Instrumental, dark medieval fantasy game music. Warm, small and tired, 66 bpm, F major with minor turns. A single soft lute and a low wooden flute by a campfire, very light bowed strings. Survivors resting, not safe but alive. Gentle and human, a little hopeful. Raw, close, dusty recording. Steady loop with no intro and no big ending, even volume from start to finish.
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
