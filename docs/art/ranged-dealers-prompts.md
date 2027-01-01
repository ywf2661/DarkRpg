# 폭파공과 쇠뇌 사수 그림 프롬프트

설계: `docs/design/2027-01-01-ranged-dealers.md`. **아직 받지 않았다.**

## 쓰는 법

1. 그림마다 **지피티 새 대화**를 연다.
2. `art/sheets/base.png`, `art/sheets/knight.png`를 이 순서로 첨부하고 프롬프트를 붙여 넣는다.
3. 결과를 `art/sheets/bomber.png`, `art/sheets/crossbowman.png`로 저장한다(또는 dd 폴더에 넣는다). `tools/slice_sheets.py`로 잘라 `prototype/sprites/`에 넣고, 크기가 어긋나면 `SCALE_BY_NAME`에 비율을 더한다.

대화창 초상화와 첫 화면 그림은 **전신 그림이 정해진 뒤에** 그 그림을 첨부해서 뽑는다. 먼저 뽑으면 얼굴과 옷이 서로 달라진다. 그때 `portraits-prompt.md`와 `title-heroes-prompt.md`에 프롬프트를 더한다.

## 폭파공 (`bomber.png`)

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Blaster", a mine worker who carries black powder, in a plague-ridden medieval world.
- Adult, short and stocky, clearly shorter than the knight, broad shoulders, thick forearms.
- A normal living human face, clearly visible, black with soot. Only the skin around the eyes is clean and pale. This pale band across the eyes must be readable at small size.
- Cropped hair under a tight, scorched leather hood that leaves the whole face free.
- A heavy, soot-black leather work apron over a dark grey shirt with rolled-up sleeves. Thick gloves, heavy boots, burn marks along the hems.
- ONE small wooden powder keg with iron hoops is strapped to the back. It is about as large as the torso and always visible behind the shoulder.
- A thick coil of off-white fuse cord hangs across the chest from one shoulder to the hip. It is the lightest shape on the body.
- ONE short, blunt miner's hammer, held in the right hand.
- Colors: soot black, ash grey, old wood, off-white cord. All of them muted and a little dirty, so the character fits beside the knight. NO rust brown clothes, NO green, NO purple, NO bright red.
- Mood: gruff, careful with the hands, used to loud noises.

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
| 불붙은 심지나 연기가 그려짐 | `Nothing is burning. Remove every flame, spark and smoke trail. The fuse cord is clean, unlit, off-white rope.` |
| 굴착꾼처럼 보임(곡괭이, 녹빛) | `This is not an armored digger. Replace the tool with one short blunt hammer, remove all iron plates, and make the clothes soot black and ash grey instead of rust brown.` |
| 얼굴이 너무 까매서 안 보임 | `Make the pale, clean skin around the eyes wider and lighter. Eyes, nose and mouth must be readable at small size.` |
| 통을 손에 들고 있음 | `The keg stays strapped to the back in all five poses. The throwing hand in pose 2 is open and empty.` |
| 기사만큼 큼 | `Make this person about 10% shorter than the knight in Image 2, but broader in the shoulders.` |

## 쇠뇌 사수 (`crossbowman.png`)

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Old Watchman", a wall guard who has stood too many night watches, in a plague-ridden medieval world.
- An old man, tall, lean, slightly bent forward, about the knight's height.
- A normal living human face, clearly visible: deep wrinkles, tired narrow eyes, a thick drooping ash-grey mustache. No beard.
- An old iron hat with a very WIDE, flat brim, dented, worn a little too low. The brim is clearly wider than the head.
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
| 활처럼 보임 | `Replace the bow with one heavy crossbow: a thick wooden stock, a short steel bow mounted across its front end, and a small crank at the rear.` |
| 궁수와 헷갈림 | `Remove the hood and every green tone. The wide iron brim and the long faded mustard coat must be the first things you notice.` |
| 쇠뇌가 옆 칸으로 넘어감 | `Keep everything identical, but make the crossbow shorter, so that pose 2 stays inside its own fifth of the canvas.` |
| 갑옷 입은 군인처럼 나옴 | `Remove all plate armor. This is an old night watchman in a long patched cloth coat.` |
| 매끈한 만화풍으로 나옴 | `Redraw it in the pixel style of Image 2: visible square pixels, thick near-black outline, rough textures, small realistic proportions.` |
