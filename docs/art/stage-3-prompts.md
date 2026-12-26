# 3스테이지 그림 프롬프트

잔가지꾼 · 숲망꾼 · 깃털비 · 천 개의 기도 · 칼날꽃 · 봉오리 · 정원 배경

## 쓰는 법

1. 몬스터마다 **지피티 새 대화**를 연다.
2. 각 항목에 적힌 그림을 **순서대로** 첨부하고 프롬프트를 붙여 넣는다. 「어둠의 회랑」 그림은 `dungeon-crawler` 저장소의 `images/monsters/`에 있다.
3. 결과를 `art/sheets/<파일 이름>.png`로 저장하고 `tools/slice_sheets.py`로 자른다. 크기가 어긋나면 `SCALE_BY_NAME`에 비율을 추가한다.
4. 자세마다 **한 덩어리로 이어져** 있어야 한다. 자르는 도구가 가장 큰 덩어리 5개를 몸으로 보기 때문이다.
5. 여섯 장 모두 2026-12-26에 게임에 넣었다. 다시 뽑은 그림은 `prototype/sprites/`의 같은 이름을 덮어쓴다. 바꾼 뒤 `autobattle.html`의 `DOWN_Y`에 있는 값도 다시 본다.

## 이끼 진 잔가지꾼 (`moss_twig.png`)

앞줄에서 버티는 느린 덩치. 이끼와 마른 가지가 사람 모양으로 엉겼다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/goblin.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the twig one): this is the same creature. Keep the identity: a hunched heap of moss, dry twigs and dead leaves with two small lights deep inside. Redraw it in the pixel style of Image 1.

CHARACTER: "The Mossy Twig-Gatherer", someone who once gathered fallen branches in the palace garden and is now overgrown by them, in a sunken medieval kingdom.
- A low, wide, heavy figure: a hunched heap of dark green moss, knotted dry twigs and brown dead leaves. About four fifths of the knight's height and clearly wider than the knight.
- The heap still reads as a stooped person: rounded shoulders, two thick arms of braided twigs, two short stump legs.
- The face is a dark hollow between the leaves with two tiny, dim, pale-yellow lights. No mouth.
- One longer crooked branch sticks out of the back like a carried bundle.
- Colors: dark olive moss, grey-brown wood, a few dull rust-orange leaves. No bright green.
- Mood: slow, stubborn, half asleep. NOT cute, not a cartoon tree.

PLAGUE LOOK: this is a living person or creature frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- It has exactly TWO arms, both made of braided twigs. No weapon.
- All leaves and twigs are attached to the body.

POSES, left to right, always facing RIGHT
1. IDLE: slumped wide stance, both twig arms hanging almost to the ground.
2. ATTACK: heavy step forward, the front arm swung out to the right like a thick knotted whip, still attached and inside this pose's own fifth.
3. HIT: rocked back to the left, twigs bent, front arm thrown up.
4. DODGE: hunkered down into a low mossy mound, arms wrapped around itself.
5. DOWN: collapsed into a flat, wide heap of moss and broken twigs, lights gone out. The heap itself rests on the ground line.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The bottom of poses 1-4 and the heap of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 36% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 귀엽거나 만화 속 나무 같음 | `Make it darker, heavier and more unsettling: wet knotted moss, broken grey twigs, a deep black face hollow. No smile, no big round eyes.` |
| 잎과 가지가 떨어져 떠 있음 | `Attach every leaf and twig to the body so that each pose is one connected shape.` |

## 숲망꾼 (`web_weaver.png`)

거미줄로 묶는 작은 사람. 걸리면 피하지도 움직이지도 못한다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/spider.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the web weaver): this is the same person. Keep the identity: hollow tree-stump hood with two pale lights, ragged blue-grey shawl, cloth belt, thin bark legs, crooked staff wrapped in web. Redraw it in the pixel style of Image 1.

CHARACTER: "The Forest Netter", a small person who strung nets over the garden trees and now wears a hollow stump for a head, in a sunken medieval kingdom.
- Small, thin, crooked figure, about four fifths of the knight's height.
- The head is hidden in a hollow, broken tree stump worn like a hood. In the dark opening there are only two dim, pale lights. One dry leaf on top.
- Ragged blue-grey shawl over the shoulders, a dirty linen wrap tied at the belly with a cord, thin arms and legs like peeled bark.
- One crooked wooden staff. Its top is wound thick with dirty grey-white spider web, like a spindle.
- Colors: grey-brown bark, dull blue-grey cloth, dirty white web.
- Mood: patient, sly, silent. It is a person, not a spider: no extra legs, no fangs.

PLAGUE LOOK: this is a living person or creature frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- The figure has exactly TWO arms and TWO legs, and exactly ONE staff in each pose, always in the same hand.
- The other hand is empty.

POSES, left to right, always facing RIGHT
1. IDLE: slightly bent stance, staff planted upright on the right side of the body.
2. ATTACK: step forward, staff thrust out to the right, a SHORT thick strand of web hanging from its tip and still attached. The web does not fly away.
3. HIT: torso thrown back to the left, staff swung up across the chest.
4. DODGE: ducked very low behind the staff, shawl pulled around the body.
5. DOWN: lying face-down flat, head to the right, stump hood still on, staff lying flat on the ground beside the body. The TORSO itself rests flat on the ground line. No weapon, shield or limb reaches lower than the torso, and nothing props the body up.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- Feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 38% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 거미처럼 다리가 여러 개 | `This is a person, not a spider. Exactly two arms and two legs. Remove all other limbs.` |
| 거미줄이 따로 날아감 | `Remove all flying web. Only the web wound around the staff tip and one short strand hanging from it may stay.` |

## 울부짖는 깃털비 (`feather_rain.png`)

떠다니며 모두에게 깃털을 뿌린다. 빠르고 잘 피한다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/harpy.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the feather rain): this is the same creature. Keep the identity: a round, dense ball of ragged grey feathers with short wings and no clear face. Redraw it in the pixel style of Image 1: darker, dirtier and not cute.

CHARACTER: "The Wailing Feather Rain", many garden birds pressed together into one crying ball of feathers, in a sunken medieval kingdom.
- One single CONNECTED round mass of overlapping ragged feathers, a little more than half the knight's height and about as wide.
- Two short, torn wings stick out of the sides. Several small thin bird feet hang down from the bottom.
- No proper face: one open dark beak half buried in the feathers, crying out to the RIGHT.
- Colors: cold grey, slate and dirty violet-grey, a few darker broken quills.
- It HOVERS in the air. There is nothing under it: no perch, no ground, no pedestal.
- Mood: panic, noise, grief. NOT cute, not a fluffy chick or an owl.

POSES, left to right, always facing RIGHT
1. IDLE: hovering, wings half open, feet hanging loosely.
2. ATTACK: puffed up to its widest, both wings thrown open toward the right, beak wide open, feathers standing on end but all still attached.
3. HIT: squashed and tilted back to the left, one wing bent, feathers ruffled.
4. DODGE: pulled in thin and narrow, wings folded tight, tilted to the left.
5. DOWN: a flat, limp heap of feathers lying on the ground, wings spread and lifeless, beak closed. The heap itself rests on the ground line.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The hanging feet of poses 1-4 and the heap of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Upright shape about 28% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 귀여운 병아리나 부엉이 같음 | `Make it darker and more unsettling: ragged broken quills, dirty slate-grey feathers, a black open beak. No big eyes, no fluffy cute look.` |
| 깃털이 따로 흩날림 | `Remove every loose feather. Each pose must be one connected shape (the game draws the flying feathers itself).` |

## 천 개의 기도 (`thousand_prayers.png`)

맨 뒤에서 기도로 봉오리를 재촉한다. 가장 먼저 노릴 적.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/cultist.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the prayers): this is the same person. Keep the identity: tall dark-red hooded robe covered with small sewn-on stitches, faded gold trim, hands joined around a small dim light, strings of wooden prayer beads and tags. Redraw it in the pixel style of Image 1.

CHARACTER: "The Thousand Prayers", a tall figure whose robe is sewn full of other people's prayers, in a sunken medieval kingdom.
- Tall, narrow, upright adult. Slightly taller than the knight.
- Long heavy dark-red robe with a deep pointed hood. The face is completely lost in shadow, no eyes.
- The whole robe is covered with small pale cross-stitches and tiny sewn-on scraps of cloth, one for every prayer. No readable letters.
- Both hands are joined in front of the chest around ONE small, dim, warm light. Strings of wooden beads and little wooden tags hang from the wrists.
- Bare, worn feet under the hem.
- Colors: dried-blood red, faded gold, brown wood. The small light is the only bright spot.
- Mood: devout, exhausted, never stops whispering.

PLAGUE LOOK: this is a living person or creature frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- The figure has exactly TWO arms and TWO hands. Both hands stay together around the light, except in the attack pose.
- No weapon, no staff, no book.

POSES, left to right, always facing RIGHT
1. IDLE: standing upright, head bowed, both hands joined around the light at the chest.
2. ATTACK: leaning forward to the right, one arm stretched out with an open palm, the other hand holding the light at the chest, beads swinging but attached.
3. HIT: bent back to the left, hood thrown back a little, hands pressed to the chest.
4. DODGE: folded down on one knee, wrapped tightly in the robe.
5. DOWN: lying face-down flat, head to the right, robe spread flat on the ground, light gone out, beads lying beside the hand. The TORSO itself rests flat on the ground line. No weapon, shield or limb reaches lower than the torso, and nothing props the body up.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- Feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 47% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 얼굴이나 해골이 보임 | `Hide the face completely: only black shadow inside the hood. No skull, no eyes.` |
| 빛이 너무 번짐 | `Shrink the light to one small dim spot between the hands. No rays, no halo, no glow around the body.` |

## 넝쿨진 칼날꽃 (`bladed_bloom.png`)

보스. 정원을 놓지 못한 정원사. 가장 많이 때린 사람을 가위로 노린다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/bladedbloom.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the gardener): this is the same boss. Keep the identity: a tall column of dark vines with one big purple flower where the head should be, smaller purple flowers on the vines, and one old pair of garden shears. Redraw it in the pixel style of Image 1.

CHARACTER: "The Bladed Bloom", the palace gardener who could not leave the garden and slowly became part of it, in a sunken medieval kingdom.
- Huge: about 1.8 times the knight's height. A tall, narrow, slightly bent column of dark grey-green vines and dry leaves that still hints at a person: shoulders, a bowed neck, two long vine arms, a trailing hem of roots on the ground.
- Where the head should be there is ONE large, dull purple flower, turned to the RIGHT. No face, no eyes, no mouth, no teeth.
- Four or five small purple flowers grow along the vines.
- The FRONT hand holds ONE big, old, rusty pair of garden shears with long blades. The shears are the only clear, clean shape on the body and must be recognizable at first glance.
- Colors: grey-green and near-black vines, dull purple flowers, rust-brown iron with a pale worn edge.
- Mood: careful, tired, still tending the garden. Sad rather than monstrous.

PLAGUE LOOK: this is a living person or creature frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- The figure has exactly TWO arms. There is exactly ONE pair of shears in each pose, always in the front hand. The other hand is empty vines.
- The shears are garden shears with two blades and two handles, not a sword, scythe or claw.

POSES, left to right, always facing RIGHT
1. IDLE: standing bent forward a little, shears hanging closed at the right side of the body.
2. ATTACK: whole body leaning far to the right, front arm stretched out, shears WIDE OPEN and about to snap shut. Everything stays inside this pose's own fifth.
3. HIT: bent back to the left, flower thrown up, shears closed and pulled to the chest.
4. DODGE: twisted narrow, vines pulled tight, flower half closed.
5. DOWN: collapsed into a long, flat heap of limp vines on the ground, flower wilted at the right end, shears lying flat in front of it and touching the vines. The heap itself rests on the ground line and is no wider than its own fifth of the canvas.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The bottom of poses 1-4 and the heap of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 62% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 가위가 칼이나 낫처럼 보임 | `Keep everything identical, but redraw the weapon as one clear pair of old garden shears: two long blades crossing at a pivot, two wooden handles.` |
| 꽃에 얼굴이나 이빨이 생김 | `Remove the face. The head is only a large dull purple flower: no eyes, no mouth, no teeth.` |
| 가위가 두 개 이상 | `Exactly one pair of shears in each pose, in the front hand. Remove every other blade.` |

## 봉오리 (`garden_bud.png`)

쓰러진 적의 자리에 남는 꽃봉오리. 두 라운드 안에 밟지 않으면 다시 핀다. 2번 자세는 피기 직전 라운드에 보인다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/bladedbloom.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the gardener): the bud grows from the same plant. Use the same dull purple petals and grey-green vines. Do not draw the gardener.

CHARACTER: "The Bud", one closed flower bud that grows where someone has fallen, in a sunken medieval kingdom.
- ONE closed, swollen, dull purple flower bud on a short thick stalk, held by grey-green sepals. A few low leaves and short vines spread on the ground around the stalk, all connected.
- Small: a little less than half the knight's height.
- The bud looks heavy and too full, as if something is curled up inside. No face, no eyes, nothing visible inside.
- Colors: dull purple, grey-green, near-black outline. No bright pink, no fresh green.
- Mood: quiet, wrong, about to open.

POSES, left to right, always facing RIGHT
1. IDLE: upright, tightly closed.
2. SWELLING: upright, bigger and rounder, petal tips just starting to part.
3. HIT: bent back to the left on its stalk, one petal torn.
4. SWAY: leaning gently to the left, tightly closed.
5. DOWN: broken off and trampled flat, stalk snapped, petals crushed, all in one low connected heap. The heap itself rests on the ground line.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The bottom of poses 1-4 and the heap of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Upright plant about 20% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 활짝 핀 꽃으로 나옴 | `Keep everything identical, but the bud must stay closed in all five poses.` |
| 화분이나 땅이 같이 그려짐 | `Remove the pot, soil and ground. Only the plant itself on a transparent background.` |

## 배경 쓰는 법

1. 먼 배경과 땅은 꼭 필요하고, 화단은 선택이다. **한 장씩 새 대화에서** 만든다.
2. 결과를 `art/bg/<파일 이름>.png`로 저장한다. 게임에는 높이 846으로 줄인 WebP를 `prototype/bg/`에 넣는다.
3. 땅의 윗선이 높이의 83%에 오지 않으면 넣을 때 위아래로 옮겨 맞춘다. 먼 배경과 화단은 2026-12-26에 넣었다(화단은 밑변을 땅 윗선에 맞추려고 30픽셀 올림). 남은 것은 땅이다.
4. 배경에는 보라색을 쓰지 않는다. 보라색은 봉오리의 색이라 싸울 때 헷갈린다.

## 정원 먼 배경 (`garden_far.png`)

맨 뒤에 깔리는 그림. 돌 천장 아래 멈춘 정원과, 어렴풋한 왕궁 첨탑. 꼭 필요합니다.

첨부: 1. `art/bg/bg_far.png`, 2. 「어둠의 회랑」 `images/backgrounds/dungeon1.png`

```text
Create the far background of a side-view battle scene for a 2D game: a royal palace garden that sank deep underground and stopped in time.

REFERENCES
- Image 1 (palace silhouette): use the same cold blue-grey colors and the same distant, hazy palace shapes. Do not copy the open sky.
- Image 2 (stone hall): use the same dark, mossy, worn stonework and pixel texture. Do not copy the corridor, the gates or the torches.

STYLE: chunky dark-fantasy pixel art with visible square pixels, soft dark outlines, muted desaturated colors, gritty worn stone. Match the pixel size and gloomy mood of the reference images.

SCENE
- The garden lies inside a huge cavern. The top is a rough, dark STONE CEILING, not a sky: no moon, no stars, no clouds.
- Long, dry, brown-grey vines hang from the ceiling in uneven curtains, longer at the left and right, shorter in the middle.
- In the far middle distance, faint through pale mist, stand the spires and roofs of a sunken royal palace. Only a dim silhouette, a little lighter than the darkness around it.
- In front of the palace: rows of abandoned flower beds, low trimmed hedges gone brown, a dry stone fountain and two broken garden arches, all small and far away.
- The flowers are frozen in full bloom, faded to dusty grey-white and pale beige. Not one petal lies on the ground.
- Light: only a weak, cold, blue-grey glow from the mist behind the palace. No torches, no fire, no lamps.
- Mood: silent, airless, beautiful once.

KEEP CALM
- The characters stand in front of the area between 40% and 83% of the image height. Keep that band soft, low in contrast and fairly dark, with no bright spots.
- NO purple or violet anywhere: purple flowers are a warning sign in this game.
- The most detailed parts are the ceiling and the hanging vines.

TECHNICAL RULES
- Fully painted from edge to edge, no transparent areas.
- The top 11% of the image is cut off on screen, and the bottom 17% is hidden by the ground layer. Put nothing important there.
- Canvas: wide landscape, 2.2:1 (1860 x 846).
- The left and right edges must continue into each other, because the game repeats the image sideways. Put nothing unique across an edge, and keep both edges equally dark.
- No people, monsters, animals, skulls or bones. No text, letters, numbers, frame or border.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 하늘이나 달이 보임 | `This is deep underground. Replace the whole sky with a dark, rough stone ceiling with hanging dry vines. No moon, stars or clouds.` |
| 보라색 꽃이 있음 | `Recolor every purple, pink or violet flower to dusty grey-white and pale beige. Change nothing else.` |
| 가운데가 너무 밝거나 복잡함 | `Keep the same scene, but make the band between 40% and 83% of the height darker, softer and lower in contrast, so that characters stand out in front of it.` |

## 정원 땅 (`garden_ground.png`)

인물이 밟고 서는 땅. 위쪽은 투명해야 합니다. 꼭 필요합니다.

첨부: 1. `art/bg/bg_ground.png`

```text
Create ONLY the ground strip of a side-view battle scene for a 2D game: the old stone path of a royal palace garden that sank underground.

REFERENCES
- Image 1 (ground layer): copy its layout exactly: the same strip height, the same straight top edge at the same height, everything above it transparent. Change only the material.

STYLE: chunky dark-fantasy pixel art with visible square pixels, soft dark outlines, muted desaturated colors, gritty worn stone. Match the pixel size and gloomy mood of the reference images.

SCENE
- A straight, flat garden path seen from the side: large worn, cracked paving stones along the top, dark packed soil and broken stone below.
- Dry moss and thin dead roots in the cracks. Here and there a low tuft of brown grass on the top edge, no taller than 4% of the image height.
- A few pieces of a broken clay flowerpot and a piece of low stone edging, half sunk into the soil.
- Colors: cold grey-brown stone, almost black soil, dull olive moss. Darker toward the bottom.

KEEP CALM
- The ground is one even strip across the whole width: no steps, holes, slopes or gaps.
- Names and health bars are written over the soil, so keep it dark and quiet.
- NO purple or violet, no flowers, no fallen petals.

TECHNICAL RULES
- The straight top edge, where feet stand, lies at exactly 83% of the image height, measured from the top. The strip fills everything from there to the bottom edge.
- Everything above the strip is fully transparent (real alpha). No sky, mist, wall or shadow above it.
- Canvas: wide landscape, 2.2:1 (1860 x 846).
- The left and right edges must continue into each other, because the game repeats the image sideways. Put nothing unique across an edge, and keep both edges equally dark.
- No people, monsters, animals, skulls or bones. No text, letters, numbers, frame or border.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 위쪽이 투명하지 않음 | `Same image, but everything above the ground strip must be fully transparent (real alpha). No checkerboard pattern drawn in.` |
| 땅 높이가 안 맞음 | `Keep the design, but move the straight top edge of the ground to exactly 83% of the image height, like in the reference image, and let the ground fill everything below it.` |
| 땅이 울퉁불퉁함 | `Make the top edge one straight, level line across the whole width. Only small tufts of dry grass may stick out above it.` |

## 정원 화단 (선택) (`garden_near.png`)

먼 배경과 땅 사이에 끼우는 그림. 있으면 카메라가 움직일 때 깊이가 살아납니다. 없어도 됩니다.

첨부: 1. `art/bg/bg_near.png`

```text
Create ONLY the middle layer of a side-view battle scene for a 2D game: neglected flower beds of a sunken royal palace garden, placed on transparency.

REFERENCES
- Image 1 (middle layer): copy its layout exactly: tall shapes at the far left and far right, only low shapes in the middle, everything else transparent. Replace the graveyard with a garden.

STYLE: chunky dark-fantasy pixel art with visible square pixels, soft dark outlines, muted desaturated colors, gritty worn stone. Match the pixel size and gloomy mood of the reference images.

SCENE
- Far left and far right: one tall, broken wooden trellis or stone garden arch on each side, wrapped in dry vines, leaning a little.
- Next to them: overgrown stone planters with frozen, faded grey-white flowers, a rusty watering can, a toppled garden bench.
- In the middle 50% of the width: only very low, dry hedge stubs and thin stems, no taller than 8% of the image height.
- Almost a silhouette: very dark grey-green and grey-brown, with only a little detail. Darker than the characters who stand in front of it.

KEEP CALM
- The middle must stay open, because the characters fight there.
- NO purple or violet.

TECHNICAL RULES
- The shapes stand on one straight base line at 81% of the image height. Nothing goes below it.
- Everything around the shapes is fully transparent (real alpha). No mist, sky or ground.
- Canvas: wide landscape, 2.2:1 (1860 x 846).
- The left and right edges must continue into each other, because the game repeats the image sideways. Put nothing unique across an edge, and keep both edges equally dark.
- No people, monsters, animals, skulls or bones. No text, letters, numbers, frame or border.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 가운데가 막혀 있음 | `Keep the left and right sides, but clear the middle 50% of the width: only low hedge stubs up to 8% of the image height may stay there.` |
| 너무 밝아서 앞으로 튀어나옴 | `Make the whole layer much darker and flatter, almost a silhouette, with less detail.` |

## 모두에게 쓰는 수정 문장

| 문제 | 이어서 보낼 문장 |
|---|---|
| 자세끼리 붙음 | `Keep everything identical, but shrink the horizontal reach of each pose so there is a clear empty gap between all five figures.` |
| 쓰러진 자세가 떠 보임 | `Keep everything identical, but in pose 5 lower the body so the torso itself lies on the ground line. Nothing may hang below it.` |
| 픽셀이 뭉개지고 매끈함 | `Redraw with the same large, crisp square pixels and thick dark outline as the knight reference. No smooth gradients or painterly blur.` |
| 배경이 투명하지 않음 | `Same image, fully transparent background (real alpha), no checkerboard pattern drawn in.` |
| 너무 밝고 선명함 | `Make it darker and more desaturated, like the knight reference. Keep only the small accent color.` |
