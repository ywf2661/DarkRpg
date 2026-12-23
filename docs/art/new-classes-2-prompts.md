# 새 직업 4명 그림 프롬프트

갈고리 사냥꾼 · 사형집행인 · 결투가 · 등불지기

## 쓰는 법

1. 직업마다 **지피티 새 대화**를 연다. 한 대화에서 이어 만들면 앞 캐릭터의 옷이나 색이 섞이기 쉽다.
2. `art/sheets/base.png`(1번), `art/sheets/knight.png`(2번)를 이 순서로 첨부하고 해당 프롬프트를 붙여 넣는다.
3. 결과를 `art/sheets/<파일 이름>.png`로 저장하고 `tools/slice_sheets.py`로 자른다. 자세한 순서와, 결과가 어긋날 때 보낼 문장은 `gambler-prompt.md`를 본다.
4. 네 명 모두 2026-12-23에 게임에 넣었다. 다시 뽑으면 위 3번까지만 하면 된다. 결투가 시트는 찌르는 칼끝이 옆 자세에 겹쳐 있어서 손으로 분리한 것이다.

## 갈고리 사냥꾼 (`hunter.png`)

마른 노인, 잿빛 늑대 가죽, 어깨에 감은 사슬과 갈고리

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Hook Hunter", an old poacher who drags hidden prey out into the open, in a plague-ridden medieval graveyard world.
- Lean, sinewy old adult with a bent back. Same height as the knight but narrower. NOT a big brute.
- Ash-grey wolf pelt over the head and shoulders, the wolf's upper jaw forming a hood. Under it a weathered face with a short white beard.
- Dark rust-brown leather jerkin, wrapped forearms, patched trousers, worn boots.
- A long rusty iron chain coiled diagonally over one shoulder, ending in a single large curved hook.
- Front hand holds the hook. Back hand holds a short broad skinning knife. A small sprung animal trap hangs from the belt.
- Mood: patient, cold, experienced.

POSES, left to right, always facing RIGHT
1. IDLE: stooped stance, hook hanging from the front hand on a short length of chain, knife low in the back hand.
2. ATTACK: wide forward step, front arm thrown out to the right at full stretch, the hook just leaving the fingers on a SHORT bit of chain, back arm paying out the coil.
3. HIT: torso and head thrown back to the left, front arm flung up, pelt slipping, chain rattling loose against the body.
4. DODGE: crouched low like a stalking animal, weight on one leg, coil hugged to the chest.
5. DOWN: lying face-down flat on the ground, head to the right, wolf pelt covering the head, chain and hook lying against the body.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- Feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 45% of the canvas height.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every weapon, chain and cloth piece touches or almost touches its own body. No flying objects, sparkles, motion lines, glow or smoke (the game draws those effects itself).
- Same outfit, colors, proportions and pixel size in all five poses.
```

## 사형집행인 (`headsman.png`)

자루 두건을 쓴 거구, 가죽 앞치마, 초승달 큰 도끼

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Headsman", a silent executioner who carves a notch into the axe handle for every head taken, in a plague-ridden medieval graveyard world.
- Massive, broad-shouldered adult with a thick neck. Slightly taller than the knight and much wider.
- Rough burlap sack hood tied at the neck with rope, only two dark eye holes. No face visible.
- Long stained leather butcher's apron over a charcoal-black sleeved tunic, heavy studded gloves, iron-toed boots. Arms fully covered.
- One huge two-handed axe with a wide crescent blade, dull iron with a chipped edge, long dark wooden handle covered in small notches.
- Palette: charcoal, dirty tan burlap, dark brown leather, small amounts of dried dark red on the apron. No bright colors.
- Mood: slow, heavy, emotionless.

POSES, left to right, always facing RIGHT
1. IDLE: standing heavily, axe head resting on the ground in front of the feet, both hands on the top of the handle.
2. ATTACK: deep forward step, both hands driving the axe down in front, the blade at waist height to the right, back bent into the blow.
3. HIT: upper body knocked back to the left, one hand off the handle, hood twisted sideways, axe held low against the leg.
4. DODGE: shoulders turned away and leaning back, axe handle held upright close to the chest.
5. DOWN: lying face-down flat on the ground, head to the right, axe lying along the body.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- Feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 48% of the canvas height. The axe never rises above the top of the hood.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every weapon, chain and cloth piece touches or almost touches its own body. No flying objects, sparkles, motion lines, glow or smoke (the game draws those effects itself).
- Same outfit, colors, proportions and pixel size in all five poses.
```

## 결투가 (`duelist.png`)

한쪽 소매가 빈 몰락 귀족, 바랜 와인색 외투, 세검

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Duelist", a ruined noble with one arm left and nothing to lose, in a plague-ridden medieval graveyard world.
- Slim, upright adult with a proud posture. Same height as the knight but clearly narrower.
- Bare head with long dark hair tied back at the neck, streaks of grey, a scar across one cheek. No hat, no helmet, no mask.
- Faded wine-red noble's coat with tarnished silver buttons and frayed tails, a yellowed ruffled collar, dark grey breeches, tall worn riding boots.
- The far arm is missing: that sleeve is EMPTY, pinned flat across the chest. This must be the same in every pose.
- Near hand holds a slender rapier with a silver basket hilt. The blade is spotless, the only clean thing in the image.
- Mood: elegant, bitter, dangerous.

POSES, left to right, always facing RIGHT
1. IDLE: straight-backed fencing stance, rapier held low and pointing diagonally down to the right.
2. ATTACK: long fencing lunge to the right, sword arm fully extended, rapier thrust straight forward, coat tails trailing.
3. HIT: torso and head thrown back to the left, sword arm flung up, empty sleeve torn loose from its pin.
4. DODGE: graceful sidestep leaning back on the rear leg, chin tucked, rapier held upright close to the body, ready to answer.
5. DOWN: lying face-down flat on the ground, head to the right, hair spread, rapier lying against the hand.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- Feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 45% of the canvas height. Keep the rapier short enough that the lunge fits inside its fifth of the canvas.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every weapon, chain and cloth piece touches or almost touches its own body. No flying objects, sparkles, motion lines, glow or smoke (the game draws those effects itself).
- Same outfit, colors, proportions and pixel size in all five poses.
```

## 등불지기 (`lantern.png`)

눈을 붕대로 가린 무덤 안내인, 장대 끝 쇠 등불

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Lantern Bearer", a blind graveyard guide who carries a light only others can see by, in a plague-ridden medieval world.
- Thin, frail, slightly hunched adult. Same height as the knight but clearly narrower.
- Grimy linen bandage wrapped around the eyes, short cropped pale hair, hollow cheeks, calm mouth.
- Ragged blue-grey burial shroud worn as a hooded cloak with the hood down, tied with rope, bare forearms wrapped in cloth, sandals. NOT a priest: no purple robe, no cross, no holy symbols.
- A ring of old iron grave keys on the rope belt.
- Front hand holds a crooked wooden pole, with a small black iron lantern hanging from its tip on a short hook. A small warm amber flame behind the lantern glass is the only bright thing in the image. Do not draw light rays or a halo around it.
- Mood: quiet, gentle, unsettling.

POSES, left to right, always facing RIGHT
1. IDLE: leaning on the pole, lantern hanging at head height just in front of the face.
2. ATTACK: forward step, pole thrust out to the right with both hands so the lantern swings forward at chest height.
3. HIT: torso and head thrown back to the left, one hand off the pole, lantern swinging back against the body.
4. DODGE: ducked low with head tilted as if listening, lantern pulled in and shielded against the chest.
5. DOWN: lying face-down flat on the ground, head to the right, pole under the body, lantern on its side touching the hand, flame out.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- Feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 45% of the canvas height. The top of the pole never rises more than a little above the head.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every weapon, chain and cloth piece touches or almost touches its own body. No flying objects, sparkles, motion lines, glow or smoke (the game draws those effects itself).
- Same outfit, colors, proportions and pixel size in all five poses.
```
