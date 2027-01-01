# 폭파공과 쇠뇌 사수 그림 프롬프트

설계: `docs/design/2027-01-01-ranged-dealers.md`. 전신 그림 두 장과, 첫 화면·초상화·이펙트를 모은 한 장을 **모두 받아서 게임에 넣었다(2027-01-01)**. 쇠뇌 사수의 전투 자세 세 가지도 넣었다.

**폭파공은 여자, 쇠뇌 사수는 중성적인 사람**으로 그리고, 둘 다 남자처럼 보이지 않게 한다(사용자, 2027-01-01). 둘 다 일하는 어른이다. 몸을 드러내거나 예쁘게 꾸미지 않는다.

## 쇠뇌 사수의 전투 자세 한 장 (`crossbowman_battle.png`)

**받아서 넣었다**(사용자, 2027-01-01). 공격 자세가 하나뿐이라 장전할 때도, 개머리판으로 칠 때도 쇠뇌를 겨눴다. 장전되어 있는지도 서 있는 모습으로는 알 수 없었다. 다시 받으면 `crossbowman.png`와 같은 폴더에 넣고 `tools/slice_sheets.py`를 돌린다. 세 자세가 전신 다섯 자세 뒤에 이어 붙는다(`POSE`의 `ready`, `load`, `butt`).

1. 지피티 새 대화에 `art/sheets/crossbowman.png` **한 장만** 첨부한다.
2. 아래 프롬프트를 붙여 넣는다.
3. 결과를 `art/sheets/crossbowman_battle.png`로 저장한다(또는 다운로드 폴더에 넣고 알려 준다).

| 칸 | 자세 | 쓰는 곳 |
|---|---|---|
| 1 | 전투 태세 | 싸우는 동안 장전되어 있을 때 서 있는 모습. 쏘고 나면 원래의 늘어뜨린 자세로 돌아간다 |
| 2 | 장전 | 줄을 감는 차례 |
| 3 | 개머리판 | 앞줄로 밀려나 쇠뇌 자루로 칠 때 |

```text
Create a 2D game sprite sheet of ONE character in THREE new battle poses, side by side in a single horizontal row.

REFERENCE
- Image 1 is the finished sprite sheet of this character: a night watch guard with a crossbow, in five poses. Draw the SAME person. Copy exactly: the face, the jaw-length ash-blond hair, the wide iron hat, the stained mustard coat, the belt and quiver, the crossbow, the colors, the thick near-black outline, the pixel size, the light and the head-to-body ratio. Do not redesign anything.
- The three new poses must look as if they had always been part of that sheet. Do NOT repeat any of its five poses.

THE CHARACTER
- An androgynous woman of about thirty-five, tall and lean. She must never be mistaken for a man: narrow, smooth face, soft jaw, small chin, slender neck. No beard, no stubble, no heavy brow.
- In every pose the brim sits above the eyebrows, so that the face is lit and visible. Tired, tense and concentrated, not shouting.

POSES, left to right, always facing RIGHT
1. READY: battle stance with a LOADED crossbow. Feet apart, knees slightly bent, weight on the front foot, upper body leaning forward. Both hands hold the crossbow at chest height, its front end pointing to the right and slightly down, NOT raised to the eye. One thick bolt lies in the groove, the string is drawn. The head is up, the eyes watch the enemy on the right.
2. RELOADING: the crossbow stands almost upright in front of her, its front end pressed on the ground, one boot holding it down. She bends over it: one hand steadies the stock, the other turns the iron crank at the rear end. The string is half drawn, there is no bolt in the groove. The eyes look up from under the brim toward the right.
3. STOCK STRIKE: a hard, short blow at close range. She has turned the crossbow around and rams its wooden REAR end forward to the right at chest height, both hands on the stock, front knee bent, back leg stretched, coat tails swinging to the left. The steel bow is at the back, close to her body.

ARMS AND WEAPON (very important)
- Exactly TWO arms, TWO hands and ONE crossbow in each pose. Count the hands: no extra fingers under or behind the crossbow.
- The crossbow has the same size and design as in Image 1. No other weapon.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background (real alpha). No scenery, floor, shadow, frame, text, numbers or labels.
- The figures have exactly the same scale as in Image 1: pose 1 is almost as tall as the first pose of Image 1, about 45% of the canvas height, hat included. Do not enlarge them to fill the wider cells.
- The feet of all three poses rest on the same horizontal ground line, at about 83% of the canvas height. In pose 2, the front end of the crossbow stands on that line too. Nothing reaches lower.
- Each pose stays inside its own third of the canvas width, with a wide, empty gap between neighbours. No part of one pose touches another.
- Every pose is one connected shape. No flying bolts, sparks, motion lines, glow or smoke (the game draws those effects itself).
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 손이 셋이거나 손가락이 남음 | `One pose has too many hands. Each pose has exactly two arms and two hands. Remove the extra hand and keep everything else unchanged.` |
| 1번이 겨누는 자세와 똑같음 | `Redraw only pose 1: she is not aiming. Lower the crossbow from the shoulder to the chest, away from the eye, and lift the head so that the whole face is visible.` |
| 2번에서 쇠뇌를 들고만 있음 | `Redraw only pose 2: the front end of the crossbow stands on the ground, held down by one boot, and one hand turns the crank at the top. She is bent over it.` |
| 3번이 쏘는 것처럼 보임 | `Redraw only pose 3: the crossbow is turned around. The wooden rear end points to the right and hits the enemy, the steel bow is on the left, close to her body.` |
| 남자처럼 보임 | `Copy the face exactly from Image 1: narrow, smooth and soft, with a small chin and a slender neck. Keep the poses unchanged.` |
| 크기나 화풍이 다름 | `Match Image 1 exactly: the same figure height, the same pixel size, the same thick near-black outline, the same colors.` |

## 첫 화면·초상화·이펙트 한 장 (`ranged.png`)

**받아서 넣었다.** 다시 뽑을 때만 쓴다.

첫 화면의 두 사람, 대화창 초상화 둘, 공격 이펙트 여섯 개를 **한 장에** 뽑는다(사용자, 2027-01-01). 같은 그림 안에서 그리므로 초상화와 첫 화면의 얼굴도 같아진다.

1. 지피티 새 대화에 두 장을 **순서대로** 첨부한다.
   1. `art/sheets/ranged-ref-1.png` (누구를 그릴지: 확정된 전신과 얼굴)
   2. `art/sheets/ranged-ref-2.png` (어떻게 그릴지: 이미 있는 그림을 뽑을 그림과 똑같이 배치한 견본)
2. 아래 프롬프트를 붙여 넣는다.
3. 결과를 `art/sheets/ranged.png`로 저장한다(또는 다운로드 폴더에 넣고 알려 준다).

| | 왼쪽 | 오른쪽 |
|---|---|---|
| 위: 첫 화면 | 폭파공. 심지를 이로 물어 당김 | 쇠뇌 사수. 다가오는 것을 보며 줄을 감음 |
| 가운데: 초상화 | 폭파공. 담담한 얼굴 | 쇠뇌 사수. 담담한 얼굴 |

| 아래: 이펙트 | 1칸 | 2칸 | 3칸 |
|---|---|---|---|
| 1줄 | 화약통(날아갈 때, 놓였을 때) | 폭발(세 사람을 덮을 만큼 크게 쓴다) | 폭발 뒤의 연기 |
| 2줄 | 쇠뇌의 굵은 화살 | 꿰뚫림(맞은 자리) | 장전 손잡이(지금은 안 쓴다) |

- 「중성적」이라고만 쓰면 남자로 나오기 쉬워서, 쇠뇌 사수는 **중성적인 여자**라고 적었다.
- 망치와 개머리판은 이미 있는 「둔기」 그림을 쓴다. 움직임, 심지 끝의 불꽃, 빛 번짐은 게임이 만든다.

```text
Create ONE sheet with TEN separate pictures for a 2D dark-fantasy pixel-art game: two half-length figures, two portraits and six effects.

REFERENCES
- Image 1 shows WHO to draw. Left half: the BLASTER, a woman who works in the mines and carries black powder. Right half: the NIGHT WATCH, a wall guard with a crossbow. Two full-body poses above, the face below. Copy their identity exactly: face, hair, headgear, clothes, colors, keg and crossbow.
- Image 2 shows HOW to draw it: a finished sheet of the same game with two OTHER characters, in EXACTLY the layout you must use. Match the layout, the pixel size, the outline thickness, the light and the grim mood. Do NOT copy its characters, faces or effects.

LAYOUT (very important): portrait canvas, 2:3 (1024 x 1536), three blocks from top to bottom, exactly like Image 2
- TOP BLOCK, upper 45% of the canvas: 2 large half-length figures side by side.
- MIDDLE BLOCK, next 27%: 2 smaller portraits side by side.
- BOTTOM BLOCK, lowest 28%: 6 small effects, 3 columns and 2 rows.
- The Blaster is always on the LEFT, the Night Watch always on the RIGHT.
- Each picture is centered in its own cell, with a wide, empty gap to all its neighbours. Nothing touches or crosses into another cell.

BOTH PEOPLE ARE WOMEN, in all four pictures
- Each must be recognized as a woman at first glance, even at 100 pixels: soft, narrow jaw, small chin, large eyes with lashes, thin eyebrows, slender neck, narrow shoulders. No beard, no stubble, no Adam's apple, no heavy brow, no square jaw.
- BLASTER: about thirty. Soft oval face, grey-green eyes, messy chin-length ash-brown hair falling out of a torn, dark brown leather hood. Black soot only on the cheeks and the nose, never on the upper lip, chin or jaw.
- NIGHT WATCH: an androgynous woman of about thirty-five, cool, plain and boyish, but never mistaken for a man. Narrow, smooth face, high cheekbones, tired grey eyes with dark circles, ash-blond hair cut unevenly at the jaw. The wide brim of the iron hat sits above the eyebrows, so that both eyes are lit and visible.
- Tired, dirty, adult workers in fully covered, practical clothes. No makeup, no jewelry, not glamorous, not girls.
- Each woman has exactly the same face in the top block and in the middle block.

TOP BLOCK: two half-length figures for the title screen, full of emotion
1. BLASTER, PULLING THE FUSE: she hugs her wooden powder keg tightly against her chest with one arm. Its off-white fuse cord is clamped between her front teeth, and her other gloved fist pulls it taut beside her cheek. Eyes wide open, fixed on a danger to the right: afraid, but about to do it anyway. Exactly ONE keg: in her arm, NOT on her back. No hammer.
2. NIGHT WATCH, WINDING THE CROSSBOW: she holds the heavy crossbow close and slanting across her chest, its front end pointing down to the right, and turns its small iron crank with a cramped, gloved hand. She does not look at her hands: her head is raised, and her tired eyes stare from under the brim at what is coming. Lips pressed together.
- From the top of the head to the hips, ending at the bottom in a straight, horizontal cut. Face and both hands are in the upper half of the figure. The head is about one quarter of the height of the figure.
- Compact: elbows, keg, crossbow and brim stay close to the body. The figure is not wider than 80% of its height. Nothing is lifted above the head.
- Cold, pale blue moonlight from straight above and behind: a thin rim on the head and both shoulders. The face is lit softly from the front.

MIDDLE BLOCK: two portraits for the dialogue box, calm
3. BLASTER: neutral, serious, mouth closed, a steady look. The fuse cord runs across the chest, the top of one keg stands behind the left shoulder.
4. NIGHT WATCH: neutral, tired, mouth closed. High, open collar of the mustard-yellow coat, a brown leather strap across the chest.
- Head, neck, shoulders and upper chest only, ending at the bottom in a straight, horizontal cut. No hands, no weapons. Both heads have the same size.
- Cold, dim light from the upper right. The face is the brightest part. Hood, hat and apron have lighter edges, so that they stay readable on a nearly black background.

All four people are turned to the RIGHT, three-quarter view. Nobody looks at the viewer. Exactly two arms and two hands each.

BOTTOM BLOCK: six effects, left to right, top to bottom. No people, no hands.
5. POWDER KEG: one small, fat wooden keg with dark iron hoops, standing upright, the same kind as the Blaster's keg. A short, curved, off-white fuse cord sticks out of the top.
6. EXPLOSION: a heavy black-powder blast, wider than tall, bursting up and outward from a FLAT bottom edge, seen from the side. Ivory-white core, then dull yellow, then burnt orange, then a ragged, near-black smoke edge, with a few broken keg staves attached. The biggest of the six, it almost fills the width of its cell.
7. SMOKE: what is left after the blast: a low, wide, lumpy bank of dark grey-brown smoke on a FLAT bottom edge, with a few small orange embers inside. No fire.
8. CROSSBOW BOLT: one short, THICK bolt flying to the right, perfectly horizontal. Heavy iron head, dark wooden shaft, two short, stiff, pale grey vanes at the rear. Clearly shorter and thicker than an arrow.
9. PIERCING HIT: one sharp, horizontal, bone-white streak that breaks out on the right in a narrow cone of steel-white splinters, with a few dark red drops attached. Much longer than tall.
10. RELOAD: one small iron crank wheel with a wooden handle and a taut, pale cord wound around it, with one small white glint.
- Each effect is one clear, connected shape. No tiny loose particles.

STYLE, for all ten pictures
- One hand, one pixel size: chunky pixel art like Image 2, visible equal square pixels, thick near-black outline, muted and dirty colors, gritty texture.
- Not a smooth painting, not anime, not a comic book, not a photo. No soft blur, no airbrush glow. Fire, light and smoke are solid pixel shapes in two or three flat tones.
- No fuse is burning anywhere: no flame, spark or smoke on any fuse cord.
- Fully transparent background (real alpha). No grid lines, frames, scenery, shadows, text, letters or numbers.
```

**어긋날 때 이어서 보낼 말.** 한 칸만 틀렸으면 그 칸만 다시 그리게 한다.

| 문제 | 이어서 보낼 문장 |
|---|---|
| 남자처럼 보임 | `Keep the layout, poses and clothes, but these are women and they still look like men. Redraw the faces: softer and narrower jaw, smaller chin, larger eyes with lashes, thinner eyebrows, slimmer neck and shoulders. No stubble and no shadow on the upper lip or the chin.` |
| 인형처럼 예쁘거나 어려 보임 | `They are tired adult workers, not glamorous heroines and not girls. Remove the makeup, add dirt and tired eyes. Keep the soft jaw and the slender neck.` |
| 얼굴이 전신 그림과 다름 | `Copy the faces, hair and headgear exactly from the lower half of Image 1. Only add detail, do not redesign them.` |
| 위와 가운데의 얼굴이 서로 다름 | `Each woman must have exactly the same face in the top block and in the middle block. Redraw the top faces to match the portraits, with the same emotion as before.` |
| 개수나 배치가 다름 | `The sheet must have exactly ten pictures in the layout of Image 2: 2 half-length figures on top, 2 portraits in the middle, 6 effects in 3 columns and 2 rows at the bottom. Redraw the whole sheet.` |
| 서로 겹치거나 붙음 | `Keep every picture identical, but shrink each one to 80% of its size, so that there is a wide empty gap between all neighbours.` |
| 한 칸만 마음에 안 듦 | `Keep everything else exactly as it is. Redraw only the explosion: wider than tall, standing on a flat bottom edge.` (이름과 설명을 바꿔 쓴다) |
| 손이 셋임 | `The Night Watch in the top block has three hands. Keep everything else unchanged and remove the fingers under the stock of the crossbow. Exactly two hands.` |
| 통이 등에도 있음 | `In the top block the Blaster has exactly ONE keg, hugged in front of her chest. Remove the keg on her back.` |
| 불붙은 심지가 그려짐 | `No fuse is burning. Every fuse is a clean, unlit, off-white cord. Remove every flame, spark and smoke trail from the cords.` |
| 모자챙이 눈을 가림 | `Tilt the iron hat back a little. Both eyes of the Night Watch must be lit and clearly visible under the brim.` |
| 매끈한 일러스트로 나옴 | `Same sheet, but as chunky pixel art exactly like Image 2: visible square pixels, thick near-black outlines, flat muted tones, no smooth shading.` |
| 배경이 투명하지 않음 | `Same sheet with a fully transparent background (real alpha), no checkerboard pattern drawn in, no shadows.` |
| 여러 번 해도 뒤죽박죽임 | `Make two separate images instead. First only the top and the middle block, as one portrait image. Wait for my answer, then only the six effects, as one landscape image.` |

**다시 받았을 때 넣는 법**
- `python -I tools/slice_ranged.py`가 열 조각으로 잘라 첫 화면 둘, 초상화 둘, 이펙트 한 장(`effects_ranged.webp`)을 만든다. 배치가 달라졌으면 그 파일의 상자와 머리 자리를 다시 잰다.
- `autobattle.html`의 `CHEST`(숨 쉴 때 움직이는 자리)를 새 첫 화면 그림으로 다시 재고, `sprites/title/….webp?2`의 숫자를 올린다.
- 이펙트의 이름과 짝은 `FXN`과 `FXOWN`에 있다. 심지 끝의 불꽃만 코드로 그린다(`drawKeg`).

**받은 그림에서 고친 것:** 첫 화면의 쇠뇌 사수에게 손이 셋 있어서, 쇠뇌 밑의 손가락을 지우고 나무와 테두리를 이어 그렸다. `art/sheets/ranged.png`는 고친 그림이다.

## 이미 받은 전신 그림

다시 뽑을 때만 쓴다. 그림마다 새 대화를 열고 `art/sheets/base.png`, `art/sheets/knight.png`를 이 순서로 첨부한다. 결과는 `tools/slice_sheets.py`로 잘라 `prototype/sprites/`에 넣고, 크기가 어긋나면 `SCALE_BY_NAME`에 비율을 더한다.

### 폭파공 (`bomber.png`)

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Blaster", a WOMAN who works in the mines and carries black powder, in a plague-ridden medieval world.
- An adult woman of about thirty, short and sturdy, clearly shorter than the knight, with strong shoulders and forearms from years of hard work.
- A normal living woman's face, clearly visible, with a soft jaw and NO facial hair, black with soot. Only the skin around the eyes is clean and pale. This pale band across the eyes must be readable at small size.
- Messy, chin-length, ash-brown hair sticks out on both sides of the face from under a tight, scorched leather hood. The hood leaves the whole face free. The hair is clearly lighter than the hood, so she reads as a woman at small size.
- Plain and practical, not glamorous: no makeup, no jewelry, fully covered work clothes.
- A heavy, soot-black leather work apron over a dark grey shirt with rolled-up sleeves. Thick gloves, heavy boots, burn marks along the hems.
- ONE small wooden powder keg with iron hoops is strapped to the back. It is about as large as the torso and always visible behind the shoulder.
- A thick coil of off-white fuse cord hangs across the chest from one shoulder to the hip. It is the lightest shape on the body.
- ONE short, blunt miner's hammer, held in the right hand.
- Colors: soot black, ash grey, old wood, off-white cord. All of them muted and a little dirty, so the character fits beside the knight. NO rust brown clothes, NO green, NO purple, NO bright red.
- Mood: gruff, sure of herself, careful with her hands, used to loud noises.

LIFE: a healthy, uncorrupted, living person. No glowing eyes, no dark aura, no gore.

ARMS AND ITEMS (very important)
- Exactly TWO arms, exactly ONE hammer and exactly ONE keg in each pose. No pickaxe, no helmet, no goggles, no gun, no torch.
- The keg stays on the back in all five poses. The keg that is thrown in battle is drawn by the game.

POSES, left to right, always facing RIGHT
1. IDLE: standing with feet apart, hammer hanging low in the right hand, the other hand on the fuse cord.
2. ATTACK: a wide step to the right, the left arm swung forward and up with an open, empty hand, as if something heavy had just been thrown. The hammer is held low at the back leg.
3. HIT: torso and head thrown back to the left, one arm raised to protect the face, hammer held low.
4. DODGE: crouched low and turned away, both arms wrapped over the head, hammer still in the hand.
5. DOWN: lying face-down flat, head to the right, the keg on top of the back, hammer lying flat along the body. The TORSO itself rests flat on the ground line. Nothing reaches lower than the torso.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 40% of the canvas height.
- Each pose, keg and hammer included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying keg, sparks, flames, motion lines, glow or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 남자처럼 나옴 | `This character is a woman. Give her a softer jaw, no beard or stubble, and messy chin-length hair on both sides of the face. Keep the same sturdy body, clothes, keg and hammer.` |
| 몸을 드러내거나 꾸민 모습으로 나옴 | `She is a working miner, not a glamorous heroine. Cover the arms to the elbow, the chest, the waist and the legs with thick work clothes. No makeup, no jewelry, a sturdy, realistic body.` |
| 불붙은 심지나 연기가 그려짐 | `Nothing is burning. Remove every flame, spark and smoke trail. The fuse cord is clean, unlit, off-white rope.` |
| 굴착꾼처럼 보임(곡괭이, 녹빛) | `This is not an armored digger. Replace the tool with one short blunt hammer, remove all iron plates, and make the clothes soot black and ash grey instead of rust brown.` |
| 얼굴이 너무 까매서 안 보임 | `Make the pale, clean skin around the eyes wider and lighter. Eyes, nose and mouth must be readable at small size.` |
| 통을 손에 들고 있음 | `The keg stays strapped to the back in all five poses. The throwing hand in pose 2 is open and empty.` |
| 기사만큼 큼 | `Make this person about 10% shorter than the knight in Image 2, but broader in the shoulders.` |

### 쇠뇌 사수 (`crossbowman.png`)

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Night Watch", a wall guard who has stood too many night watches, in a plague-ridden medieval world.
- An ANDROGYNOUS adult of about thirty-five, who could be a woman or a man. Tall, lean, slightly bent forward, about the knight's height, with a straight, narrow figure.
- A normal living human face, clearly visible below the brim: narrow, smooth, with high cheekbones, tired half-closed eyes and dark circles under them. NO mustache, NO beard, NO stubble, no makeup.
- Straight, dull ash-blond hair, cut at the jaw, shows on both sides of the face under the hat.
- An old iron hat with a very WIDE, flat brim, dented, worn a little low, but never covering the eyes. The brim is clearly wider than the head.
- A long, heavy, faded MUSTARD-YELLOW watchman's coat down to the knees, patched, with a high collar. It is the largest shape on the body and is easy to see at small size.
- A plain dark leather belt with a short quiver of THREE thick bolts at the hip. Dark trousers, worn boots, fingerless gloves.
- ONE big, heavy siege-style CROSSBOW of dark wood and iron, almost as long as the torso, with a thick steel bow and a small winding crank at the rear end.
- Colors: faded mustard, dark wood, dull iron, dark brown leather. All of them muted and a little dirty, so the character fits beside the knight. NO green, NO hood, NO purple, NO bright yellow, NO bright red.
- Mood: grumpy, patient, guilty about something.

LIFE: a healthy, uncorrupted, living person. No glowing eyes, no dark aura, no gore.

ARMS AND WEAPONS (very important)
- Exactly TWO arms and exactly ONE crossbow in each pose. No longbow, no sword, no shield, no plate armor, no second weapon.
- The crossbow must be recognizable at first glance: a wooden stock with a short, thick bow mounted ACROSS its front end.

POSES, left to right, always facing RIGHT
1. IDLE: standing slightly bent, the crossbow held low across the body with both hands, pointing down and to the right.
2. ATTACK: feet apart, the stock pressed against the shoulder, the crossbow held level and pointing straight to the right, one eye closed. No bolt in the air.
3. HIT: torso and head thrown back to the left, crossbow held low against the leg with one hand, the hat tilted but still on the head.
4. DODGE: crouched and leaning back, the crossbow hugged against the chest, the brim pulled down with one hand.
5. DOWN: lying face-down flat, head to the right, the crossbow lying flat along the body, the hat still touching the head. The TORSO itself rests flat on the ground line. Nothing reaches lower than the torso.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 45% of the canvas height, hat included.
- Each pose, crossbow included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying bolts, sparkles, motion lines, glow or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 수염 난 남자나 노인으로 나옴 | `Make the face androgynous: smooth, narrow, about thirty-five years old, with no mustache, beard, stubble or deep wrinkles. Straight ash-blond hair cut at the jaw shows under the hat.` |
| 어린 소녀나 소년처럼 나옴 | `This is a tired adult of about thirty-five, as tall as the knight. Use adult proportions, a longer face and dark circles under the eyes.` |
| 활처럼 보임 | `Replace the bow with one heavy crossbow: a thick wooden stock, a short steel bow mounted across its front end, and a small crank at the rear.` |
| 궁수와 헷갈림 | `Remove the hood and every green tone. The wide iron brim and the long faded mustard coat must be the first things you notice.` |
| 쇠뇌가 옆 칸으로 넘어감 | `Keep everything identical, but make the crossbow shorter, so that pose 2 stays inside its own fifth of the canvas.` |
| 갑옷 입은 군인처럼 나옴 | `Remove all plate armor. This is a night watch guard in a long patched cloth coat.` |
| 매끈한 만화풍으로 나옴 | `Redraw it in the pixel style of Image 2: visible square pixels, thick near-black outline, rough textures, small realistic proportions.` |
