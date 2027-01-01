# 첫 화면의 인물 그림 프롬프트

폭파공과 쇠뇌 사수의 프롬프트는 `ranged-dealers-prompts.md`에 있다.

첫 화면에는 **마지막에 함께한 넷**이 상반신으로 겹쳐 나온다(`docs/design/2026-12-30-title.md`). 누가 올지 모르므로 직업 열네 가지를 한 사람씩 따로 그리고, 겹치는 것은 게임이 한다. 같은 위험 앞에서 저마다 다르게 구는 모습이다(사용자): 때리려는 사람, 겁에 질린 사람, 기도하는 사람.

**네 장 모두 받아서 게임에 넣었다(2026-12-30). 5번 장도 넣었다(2026-12-31).** 한 장을 다시 뽑으면 같은 이름으로 `art/sheets/`에 넣고 `python -I tools/slice_title.py`를 돌린다. 한 사람씩 잘려 `prototype/sprites/title/`에 들어간다. 사람이 선 자리가 달라졌으면 그 파일 위쪽의 머리 위치(x)도 고친다.

도박사의 꺾인 칼과 성기사의 뻗은 손은 다시 뽑아서 **그 부분만** 옛 장에 옮겼다. 다시 뽑은 장은 테두리가 얇아지거나 매끈해져서 통째로 바꾸면 다른 사람들과 어긋난다.

## 쓰는 법

네 장으로 나눠 뽑는다. **1번 장이 마음에 들 때만 다음으로 넘어간다.** 화풍이 1번 장에서 정해진다.

| 장 | 지피티에 첨부할 그림(이 순서로, 이미 있음) | 뽑은 그림을 저장할 곳 |
|---|---|---|
| 1. 처음 파티: 기사, 창병, 궁수, 사제 | `art/bg/title_party_ref.png` | `art/sheets/title_1.png` |
| 2. 앞줄에 서는 이들: 피의 맹세자, 사형집행인, 결투가, 성기사 | `art/bg/title_ref_2.png`, 완성된 1번 장 | `art/sheets/title_2.png` |
| 3. 뒤에 서는 이들: 등불지기, 거머리 의사, 역병숙주, 나팔수 | `art/bg/title_ref_3.png`, 완성된 1번 장 | `art/sheets/title_3.png` |
| 4. 고용으로만 만나는 이들: 도박사, 갈고리 사냥꾼 | `art/bg/title_ref_4.png`, 완성된 1번 장 | `art/sheets/title_4.png` |
| 5. 칼리버 X를 쥔 성기사 | `prototype/sprites/title/paladin.webp`, `art/sheets/portrait-paladin-caliber.png`, `art/sheets/caliber.png` | `art/sheets/title_5.png` |

저장하는 대신 dd 폴더에 넣어도 된다. 다키스트 던전 그림은 첨부하지 않는다.

## 누가 어떤 모습인가

| 직업 | 모습 | | 직업 | 모습 |
|---|---|---|---|---|
| 기사 | 버팀 | | 성기사 | 감싸기 |
| 창병 | 겁에 질림 | | 등불지기 | 귀 기울임 |
| 궁수 | 쏘기 직전 | | 거머리 의사 | 서두름 |
| 사제 | 기도 | | 역병숙주 | 고통 |
| 피의 맹세자 | 분노 | | 나팔수 | 나팔 불기 |
| 사형집행인 | 가만히 기다림 | | 도박사 | 비웃음 |
| 결투가 | 찌르기 직전 | | 갈고리 사냥꾼 | 끌어당기기 |

이 모습은 직업의 것이다. 원정마다 달라지는 성격(겁 많은, 용감한)과는 상관없다.

## 다키스트 던전과 달라야 하는 것

상반신을 겹치는 것은 흔한 구도지만, 참고한 그림과 같은 자세가 나오면 바로 닮아 보인다. 그래서 프롬프트에서 막아 두었다.

- 칼을 머리 뒤로 가로질러 들기, 무기를 얼굴 옆에 곧게 세우기
- 새부리 가면을 쓴 옆얼굴: 거머리 의사의 가면은 벗어서 가슴에 늘어뜨린다
- 붉은빛, 해골 더미, 굵은 먹선

## 1번 장: 처음 파티

```text
Create ONE sheet with FOUR separate half-length character cut-outs for the title screen of a 2D dark-fantasy pixel-art game, arranged in 2 columns and 2 rows.

REFERENCE
- Image 1 shows the four characters, left to right: KNIGHT, SPEARMAN, ARCHER, PRIEST. Upper row: full body. Lower row: face. Copy their identity exactly: face, hair, headgear, clothes, colors, weapons. Do NOT copy the calm poses and expressions of Image 1.

HOW THEY ARE USED
- The game picks any four characters of the series and layers their cut-outs over each other, like a tangled crowd: shoulders and arms overlap, the front ones hide the lower half of the ones behind. The game also mirrors some of them. So every cut-out must work alone, in any place, and mirrored.
- Each of them reacts to the same danger in a completely different way. The emotion must be readable in one second from the face and the hands.

THE FOUR CHARACTERS, left to right, top to bottom. One per cell.
1. KNIGHT: BRACING. He rams his shoulder against the inside of his round shield and holds it up tight in front of his chest. The helmet is ducked low behind the rim, only the eye slit looks over it. The fist with the short sword is pulled back beside his ribs, the point forward.
2. SPEARMAN: TERRIFIED. He hugs his single long spear against his chest with both arms, the shaft running diagonally across the body, the tip below the height of his chin. Shoulders pulled up to the ears. The head is turned back over his shoulder toward something behind him: eyes wide open, mouth half open, a face that has just heard a noise.
3. ARCHER: ABOUT TO SHOOT. The bow is canted almost flat and fully drawn, the arrow points to the right and slightly down, the string hand is at the jaw. The eyes stay in the shadow of the green hood, only the clenched teeth and the tense jaw are visible.
4. PRIEST: PRAYING. The head is bowed deeply, the eyes are squeezed shut, the lips are whispering. Both thin hands are clasped around the small wooden cross and press it against the forehead. He has stopped looking at what is coming.

BODY
- Half length: from the top of the head to the hips. At the bottom, the figure ends in a straight, horizontal cut across the hips.
- Body and face turned to the RIGHT, three-quarter view or profile. Nobody looks at the viewer. Only the spearman turns his head back to the LEFT, while his body stays turned to the right. He has exactly ONE spear.
- The face and both hands are in the UPPER HALF of the figure. The lower third holds nothing important, because it is often hidden.
- All heads have the same size. The head is about one quarter of the height of the figure and stands near the middle of its width.
- Compact silhouette: elbows, weapons and cloth stay close to the body. The figure is not wider than 85% of its height.
- No weapon is lifted above the head, laid across the shoulders behind the head, or held straight up beside the face.
- Realistic adult proportions, dirty, tired, tense people. Not heroes, not anime.

STYLE
- The same hand as Image 1: chunky pixel art, visible equal square pixels, thick near-black outline, muted and dirty colors, gritty texture.
- Cold, pale blue moonlight comes from straight above and behind, a thin rim on BOTH shoulders and on top of the head. The face is lit softly from the front and is the clearest part. No red light, no glow around the figure.
- Not a comic book, no black ink hatching, no smooth painting, no soft blur.

LAYOUT RULES (very important)
- Canvas: portrait, 2:3 (1024 x 1536), as large as possible. All cells have exactly the same size.
- Each figure is centered in its own cell and fills about 85% of its height. Clearly empty gaps between neighbours. Nothing touches or crosses the edge of its cell.
- One person per cell, in one connected piece. No second person, no enemies, no scenery.
- Fully transparent background (real alpha). No grid lines, frames, shadows, smoke, text, letters or numbers.
```

## 2번 장: 앞줄에 서는 이들

```text
Create ONE sheet with FOUR separate half-length character cut-outs for the title screen of a 2D dark-fantasy pixel-art game, arranged in 2 columns and 2 rows.

REFERENCE
- Image 1 shows the four characters, left to right: BLOOD OATHKEEPER, HEADSMAN, DUELIST, PALADIN. Upper row: full body. Lower row: face. Copy their identity exactly: face, hair, headgear, clothes, colors, weapons. Do NOT copy the calm poses and expressions of Image 1.
- Image 2 is a finished sheet of the same series. Match it exactly: the same pixel size, the same outline thickness, the same light, the same head size, the same grim mood. Do not copy its characters.

HOW THEY ARE USED
- The game picks any four characters of the series and layers their cut-outs over each other, like a tangled crowd: shoulders and arms overlap, the front ones hide the lower half of the ones behind. The game also mirrors some of them. So every cut-out must work alone, in any place, and mirrored.
- Each of them reacts to the same danger in a completely different way. The emotion must be readable in one second from the face and the hands.

THE FOUR CHARACTERS, left to right, top to bottom. One per cell.
1. BLOOD OATHKEEPER: RAGING. He leans far forward and roars with a wide open mouth, the tendons of the neck stand out, the ends of the red headband whip behind him. Both fists are clenched around the handle of his huge chipped slab of a blade, which he drags up from below: only the handle and the upper part of the blade are visible at the bottom.
2. HEADSMAN: WAITING. The stillest of all. Both gloved hands are stacked on top of the axe handle in front of the chest, and the chin of the burlap sack rests on them. The head is tilted a little to one side. Two black eye holes, no expression.
3. DUELIST: ABOUT TO THRUST. The rapier is held in front of the body with the guard close to the chin, the thin blade points to the right and slightly down. The other shoulder is turned away. Cold, contemptuous eyes along the blade, one corner of the mouth pulled up.
4. PALADIN: SHIELDING. One arm is stretched out backward to the left, the open hand holds someone back who is not in the picture. The other hand grips the handle of the big hammer close under its head, in front of the chest. The chin is lifted, the eyes are open and look up at something much taller. The golden halo ring stands behind the head.

BODY
- Half length: from the top of the head to the hips. At the bottom, the figure ends in a straight, horizontal cut across the hips.
- Body and face turned to the RIGHT, three-quarter view or profile. Nobody looks at the viewer.
- The face and both hands are in the UPPER HALF of the figure. The lower third holds nothing important, because it is often hidden.
- All heads have the same size. The head is about one quarter of the height of the figure and stands near the middle of its width.
- Compact silhouette: elbows, weapons and cloth stay close to the body. The figure is not wider than 85% of its height.
- No weapon is lifted above the head, laid across the shoulders behind the head, or held straight up beside the face.
- Realistic adult proportions, dirty, tired, tense people. Not heroes, not anime.

STYLE
- The same hand as Image 1: chunky pixel art, visible equal square pixels, thick near-black outline, muted and dirty colors, gritty texture.
- Cold, pale blue moonlight comes from straight above and behind, a thin rim on BOTH shoulders and on top of the head. The face is lit softly from the front and is the clearest part. No red light, no glow around the figure.
- Not a comic book, no black ink hatching, no smooth painting, no soft blur.

LAYOUT RULES (very important)
- Canvas: portrait, 2:3 (1024 x 1536), as large as possible. All cells have exactly the same size.
- Each figure is centered in its own cell and fills about 85% of its height. Clearly empty gaps between neighbours. Nothing touches or crosses the edge of its cell.
- One person per cell, in one connected piece. No second person, no enemies, no scenery.
- Fully transparent background (real alpha). No grid lines, frames, shadows, smoke, text, letters or numbers.
```

## 3번 장: 뒤에 서는 이들

```text
Create ONE sheet with FOUR separate half-length character cut-outs for the title screen of a 2D dark-fantasy pixel-art game, arranged in 2 columns and 2 rows.

REFERENCE
- Image 1 shows the four characters, left to right: LANTERN KEEPER, LEECH DOCTOR, PLAGUE HOST, BUGLER. Upper row: full body. Lower row: face. Copy their identity exactly: face, hair, headgear, clothes, colors, weapons. Do NOT copy the calm poses and expressions of Image 1.
- Image 2 is a finished sheet of the same series. Match it exactly: the same pixel size, the same outline thickness, the same light, the same head size, the same grim mood. Do not copy its characters.

HOW THEY ARE USED
- The game picks any four characters of the series and layers their cut-outs over each other, like a tangled crowd: shoulders and arms overlap, the front ones hide the lower half of the ones behind. The game also mirrors some of them. So every cut-out must work alone, in any place, and mirrored.
- Each of them reacts to the same danger in a completely different way. The emotion must be readable in one second from the face and the hands.

THE FOUR CHARACTERS, left to right, top to bottom. One per cell.
1. LANTERN KEEPER: LISTENING. Blind, a bandage over both eyes. He holds his small iron lantern by its ring in front of the chest, the warm light falls on his chin from below. The other hand is cupped behind the ear, the head is turned to the side, the lips are slightly open. He hears it before the others see it.
2. LEECH DOCTOR: HURRYING. He pulls the cork out of a small glass jar with his teeth, his tired eyes are fixed on the jar. One hand holds the jar with a dark leech in it, the other hand holds a long needle between the fingers. The leather beak mask is NOT on his head: it hangs from its strap low on his chest, the beak points straight down.
3. PLAGUE HOST: IN PAIN. He is bent forward in a coughing fit and presses a bandaged fist against his mouth. The other hand claws into the cloth over his heart. One end of the head bandage has come loose. The single amber eye is wide open. The small clay jar swings on its cord.
4. BUGLER: BLOWING. The dark red scarf is pulled down to the chin, the cheeks are puffed out, the eyes are squeezed shut. Both hands hold the brass bugle to the lips, its bell points to the right and slightly down. The torn red and white banner flutters behind the shoulder.

BODY
- Half length: from the top of the head to the hips. At the bottom, the figure ends in a straight, horizontal cut across the hips.
- Body and face turned to the RIGHT, three-quarter view or profile. Nobody looks at the viewer.
- The face and both hands are in the UPPER HALF of the figure. The lower third holds nothing important, because it is often hidden.
- All heads have the same size. The head is about one quarter of the height of the figure and stands near the middle of its width.
- Compact silhouette: elbows, weapons and cloth stay close to the body. The figure is not wider than 85% of its height.
- No weapon is lifted above the head, laid across the shoulders behind the head, or held straight up beside the face.
- Realistic adult proportions, dirty, tired, tense people. Not heroes, not anime.

STYLE
- The same hand as Image 1: chunky pixel art, visible equal square pixels, thick near-black outline, muted and dirty colors, gritty texture.
- Cold, pale blue moonlight comes from straight above and behind, a thin rim on BOTH shoulders and on top of the head. The face is lit softly from the front and is the clearest part. No red light, no glow around the figure.
- Not a comic book, no black ink hatching, no smooth painting, no soft blur.

LAYOUT RULES (very important)
- Canvas: portrait, 2:3 (1024 x 1536), as large as possible. All cells have exactly the same size.
- Each figure is centered in its own cell and fills about 85% of its height. Clearly empty gaps between neighbours. Nothing touches or crosses the edge of its cell.
- One person per cell, in one connected piece. No second person, no enemies, no scenery.
- Fully transparent background (real alpha). No grid lines, frames, shadows, smoke, text, letters or numbers.
```

## 4번 장: 고용으로만 만나는 이들

```text
Create ONE sheet with TWO separate half-length character cut-outs for the title screen of a 2D dark-fantasy pixel-art game, arranged in 1 row of 2 columns.

REFERENCE
- Image 1 shows the two characters, left to right: GAMBLER, HOOK HUNTER. Upper row: full body. Lower row: face. Copy their identity exactly: face, hair, headgear, clothes, colors, weapons. Do NOT copy the calm poses and expressions of Image 1.
- Image 2 is a finished sheet of the same series. Match it exactly: the same pixel size, the same outline thickness, the same light, the same head size, the same grim mood. Do not copy its characters.

HOW THEY ARE USED
- The game picks any four characters of the series and layers their cut-outs over each other, like a tangled crowd: shoulders and arms overlap, the front ones hide the lower half of the ones behind. The game also mirrors some of them. So every cut-out must work alone, in any place, and mirrored.
- Each of them reacts to the same danger in a completely different way. The emotion must be readable in one second from the face and the hands.

THE TWO CHARACTERS, left to right, top to bottom. One per cell.
1. GAMBLER: SMIRKING. A crooked, toothy grin under the wide black-brown tricorne hat. He holds up one gold coin between two fingers right in front of one eye, the other eye glints beside it. The other hand slides a dagger out from under the lapel of the purple coat.
2. HOOK HUNTER: PULLING. He leans back with all his weight, teeth bared in the white beard, under the jaws of the grey wolf pelt. Both fists haul a taut, rusty iron chain that runs across the chest and leaves the figure at the lower right. The big hook hangs over his forearm.

BODY
- Half length: from the top of the head to the hips. At the bottom, the figure ends in a straight, horizontal cut across the hips.
- Body and face turned to the RIGHT, three-quarter view or profile. Nobody looks at the viewer.
- The face and both hands are in the UPPER HALF of the figure. The lower third holds nothing important, because it is often hidden.
- All heads have the same size. The head is about one quarter of the height of the figure and stands near the middle of its width.
- Compact silhouette: elbows, weapons and cloth stay close to the body. The figure is not wider than 85% of its height.
- No weapon is lifted above the head, laid across the shoulders behind the head, or held straight up beside the face.
- Realistic adult proportions, dirty, tired, tense people. Not heroes, not anime.

STYLE
- The same hand as Image 1: chunky pixel art, visible equal square pixels, thick near-black outline, muted and dirty colors, gritty texture.
- Cold, pale blue moonlight comes from straight above and behind, a thin rim on BOTH shoulders and on top of the head. The face is lit softly from the front and is the clearest part. No red light, no glow around the figure.
- Not a comic book, no black ink hatching, no smooth painting, no soft blur.

LAYOUT RULES (very important)
- Canvas: landscape, 3:2 (1536 x 1024), as large as possible. All cells have exactly the same size.
- Each figure is centered in its own cell and fills about 85% of its height. Clearly empty gaps between neighbours. Nothing touches or crosses the edge of its cell.
- One person per cell, in one connected piece. No second person, no enemies, no scenery.
- Fully transparent background (real alpha). No grid lines, frames, shadows, smoke, text, letters or numbers.
```

## 5번 장: 칼리버 X를 쥔 성기사

마지막 원정에서 성기사가 칼리버 X를 쥐었으면, 첫 화면에도 검을 쥔 모습이 나온다(`docs/design/2026-12-31-caliber-x.md`). 망치를 든 성기사는 뒤로 손을 뻗어 남을 막아선다. 검을 쥔 뒤에는 그 손이 앞으로 나가, **보이지 않는 누군가에게 손을 잡혀 끌려간다.** 검고 빨간 기운은 게임이 그린다(`auraOf`). 앞줄에 서면 손과 코등이가 화면 아래로 잘려서, 자를 때 44픽셀 올렸다.

```text
Create ONE single half-length character cut-out for the title screen of a 2D dark-fantasy pixel-art game: a paladin possessed by a cursed sword.

REFERENCES
- Image 1 is the finished title picture of the SAME man before he took the sword. Match its rendering exactly: the same pixel size, the same THICK near-black outline, the same gritty texture, the same muted colors, the same light, the same crop at the hips, the same head size compared to the body. Do NOT copy its pose, its expression or its hammer.
- Image 2 shows his face now, after he took the sword. Copy this face, hair, halo ring, scarf and shoulder plate exactly.
- Image 3 is the sword. Copy it exactly: round brass pommel, dark leather grip, brass crossguard with curled ends, violet diamond gem, ivory blade with a thin dark-red groove.

HOW IT IS USED
- The game layers this cut-out over three other people, like a tangled crowd: shoulders and arms overlap, the front ones hide the lower half of the ones behind. The game also mirrors it. So it must work alone, in any place, and mirrored.
- The others react to a danger in front of them: one shoots, one prays, one is terrified. He is the only one who does not see it. The feeling must be readable in one second from the face and the hands.

THE POSE: LED AWAY
- An invisible someone has taken him by the hand and is leading him away, and he follows like a sleepwalker.
- FAR ARM: reaches forward to the right at chest height, the elbow bent, the wrist limp. The gloved fingers are half closed, as if they were lying in another person's hand. There is NO other hand in the picture.
- NEAR ARM (the one with the shoulder plate): holds the sword in front of the chest, the gloved fist clenched far too tightly around the grip. The sword points straight down, leaning only slightly. The pommel is below his chin. Pommel, grip, crossguard and gem are clearly visible in front of the chest. The blade runs down and leaves the figure at the bottom cut.
- The upper body leans a little to the right, pulled along by the outstretched hand. The shoulders hang.
- FACE: turned to the right, three-quarter view, the head tilted slightly to one side. Eyes wide open with dull red irises, empty and unfocused, looking past everything. Lips slightly parted. No fear, no anger, no smile. Ashen skin, dark hollows under the eyes, thin black veins from the neck to the jaw. At least one eye is not covered by the hair.
- He is still a living human. No horns, no fangs, no black void instead of a face.
- Exactly TWO arms, exactly TWO hands, exactly ONE sword. The war hammer is gone.

BODY
- Half length: from the top of the halo to the hips. At the bottom, the figure ends in a straight, horizontal cut across the hips.
- The face and both hands are in the UPPER HALF of the figure. The lower third holds nothing important, because it is often hidden.
- The head stands near the middle of the width. The halo ring stands behind the head.
- Compact silhouette: the outstretched hand stays close enough that the figure is not wider than 90% of its height.
- The sword is never lifted above the head and never stands beside the face.
- Realistic adult proportions, dirty and tired. Not a hero, not anime.

STYLE
- Chunky pixel art, visible equal square pixels, thick near-black outline. The whole figure is built from about as many pixels in height as Image 1.
- Cold, pale blue moonlight comes from straight above and behind, a thin rim on BOTH shoulders and on top of the head. The face is lit softly from the front and is the clearest part.
- No red light, no aura, no smoke, no glow, no particles. The game draws those effects itself.
- Not a comic book, no black ink hatching, no smooth painting, no soft blur.

LAYOUT RULES (very important)
- Canvas: square, 1024 x 1024. One person only, centered, about 88% of the canvas height, with empty space above, left and right.
- One connected piece. No second person, no ghost, no scenery.
- Fully transparent background (real alpha). No frame, shadow, text, letters or numbers.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 테두리가 얇거나 그림이 매끈함 | `Keep the figure identical, but redraw it exactly in the style of Image 1: bigger square pixels, a much thicker near-black outline, rougher texture.` |
| 누군가의 손이나 유령이 그려짐 | `Remove the other hand. Nobody else is in the picture. His own fingers are half closed around nothing.` |
| 구걸하거나 붙잡으려는 것처럼 보임 | `He is not begging and not grabbing. The wrist is limp and the fingers are relaxed, as if someone else were holding his hand and pulling him gently.` |
| 화난 악당처럼 보임 | `He is not angry and not evil. Relax the eyebrows and the mouth. His face is empty, as if he were sleepwalking.` |
| 검이 얼굴 옆으로 올라옴 | `Lower the sword: it points straight down, and the pommel is below his chin.` |
| 뻗은 손이 너무 멀리 나감 | `Bend the elbow more. The outstretched hand stays closer to the body, so that the figure is not wider than 90% of its height.` |
| 가슴 위만 나옴 | `Zoom out a little. The figure must reach down to the hips and end in a straight horizontal cut there.` |
| 자세가 마음에 안 듦(다른 안) | `Same man, same style, new pose: he cradles the sword against his chest with both arms, the point down, and lays his ear against the pommel, as if it were whispering to him. Eyes wide open and empty.` |

## 1~4번 장의 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 표정이 밋밋함 | `Keep the characters, but make the emotions much stronger. The feeling must be readable in one second from the face and the hands.` |
| 가슴 위만 나옴 | `Zoom out a little. Every figure must reach down to the hips and end in a straight horizontal cut there.` |
| 머리 크기가 제각각 | `Keep the characters and poses, but make all heads the same size and place them at the same height in their cells.` |
| 옆 칸과 겹침 | `Keep every figure identical, but shrink each one to 75% of its cell, so that there is a wide empty gap between all neighbours.` |
| 무기가 옆으로 길게 나감 | `Keep the weapons close to the body. No figure may be wider than 85% of its height.` |
| 우리를 쳐다봄 | `Nobody looks at the viewer. Turn every face to the right, three-quarter view or profile.` |
| 옷이나 얼굴이 달라짐 | `Copy the identity of every character exactly from Image 1: the same face, hair, headgear, clothes, colors and weapons.` |
| 한 사람만 마음에 안 듦 | `Keep all other cells exactly as they are. Redraw only the spearman: more frightened, shoulders pulled up, eyes wide, looking back over his shoulder.` |
| 화풍이 1번 장과 다름 | `Redraw the sheet in the exact style of Image 2: the same pixel size, the same outline thickness, the same light and the same head size.` |
| 배경이 그려짐 | `Same image without any background, shadow or smoke. Fully transparent background (real alpha), no checkerboard pattern drawn in.` |

## 확인할 것

- 얼굴과 손만 보고도 무엇을 하는지 알겠는가
- 아래 3분의 1을 가려도 누구인지 알겠는가
- 넷의 머리 크기가 비슷한가
- 좌우를 뒤집어도 어색하지 않은가

## 바탕이 투명하지 않게 왔을 때

`title_2.png`와 `title_3.png`는 투명한 바탕 대신 체크무늬가 그려져서 왔다. `tools/slice_title.py`가 세 번에 나눠 지운다.

1. `clear`: 바깥과 이어진 체크무늬를 지운다.
2. `specks`: 머리카락 틈에 남은 흰 점과 테두리 바깥에 붙은 부스러기를 지운다.
3. `specks`의 끝: 맨 바깥 한 겹은 검은 테두리와 체크무늬가 섞인 회색이라 어두운 화면에서 가는 점선으로 보였다(사용자, 2026-12-30). 바로 옆의 검은색으로 덮는다.

그림을 다시 만들면 `autobattle.html`의 `sprites/title/….webp?2`에서 숫자를 올린다. 그대로 두면 이미 게임을 해 본 기기에는 예전 그림이 한 번 더 나온다.
