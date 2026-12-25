# 2스테이지 몬스터 그림 프롬프트

위병 · 초병 · 갈고리꾼 · 속삭임들 · 통곡 · 석판

## 쓰는 법

1. 몬스터마다 **지피티 새 대화**를 연다.
2. 각 항목에 적힌 그림을 **순서대로** 첨부하고 프롬프트를 붙여 넣는다. 「어둠의 회랑」 그림은 `dungeon-crawler` 저장소의 `images/monsters/`에 있다.
3. 결과를 `art/sheets/<파일 이름>.png`로 저장하고 `tools/slice_sheets.py`로 자른다. 크기가 어긋나면 `SCALE_BY_NAME`에 비율을 추가한다.
4. 자세마다 **한 덩어리로 이어져** 있어야 한다. 자르는 도구가 가장 큰 덩어리 5개를 몸으로 보기 때문이다.
5. 여섯 장 모두 2026-12-25에 게임에 넣었다. 다시 뽑은 그림은 `prototype/sprites/`의 같은 이름을 덮어쓴다. 바꾼 뒤 `autobattle.html`의 `DOWN_Y`에 있는 값도 다시 본다.

## 방패가 되어가는 위병 (`gate_guard.png`)

앞줄에서 막는 방패병. 팔과 큰 방패가 한 덩어리로 엉겨 붙었다.

첨부: 1. `art/sheets/base.png`, 2. `art/sheets/knight.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Gate Guard", a castle gate soldier whose left arm and tall tower shield have grown together into one mass, in a sunken medieval kingdom.
- Broad, heavy, sturdy adult soldier. Same height as the knight but clearly wider, standing low and planted like a wall.
- Battered kettle helmet with a dented brim over a dark cloth hood. The face is lost in shadow, no visible eyes.
- Rusted chainmail, a torn faded dull-red tabard with an unreadable worn crest, thick leather belt, heavy boots.
- The FRONT arm is swallowed by black scab from shoulder to hand and fused into a huge rectangular tower shield that reaches from chin to shin. The scab spreads over the shield like roots. The shield is the first thing you notice.
- The BACK arm is still a normal human arm in mail and holds a short, plain iron mace.
- Mood: tired, silent, immovable.

PLAGUE LOOK: the sickness shows as thick, cracked BLACK SCAB growing over the body like rough bark, with thin lines of dull, sickly yellow-green in the cracks. Keep the yellow-green dim and thin; it is the only accent color. This is a living person frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- He has exactly TWO arms: ONE shield arm and ONE mace arm. There is exactly ONE shield and ONE mace in each pose.
- The shield arm is always the arm nearest the enemy on the right. The other arm never grows scab, a shield or a spike.
- Copy the legs, torso lean and head position from Image 1, but follow the pose text below for the arms.

POSES, left to right, always facing RIGHT
1. IDLE: feet wide apart, shield planted upright in front of the body on the right side, mace hanging low.
2. ATTACK: heavy step forward, the whole shield shoved out to the right at chest height, body weight behind it, mace arm pulled back.
3. HIT: pushed back onto the heels, torso leaning to the left, shield knocked to one side so that the chest is open.
4. DODGE: crouched low behind the shield, only the top of the helmet showing above its rim.
5. DOWN: collapsed face-down, head to the right, the fused shield lying flat beside the body, mace next to the hand. The TORSO itself rests flat on the ground line. No weapon, shield or limb reaches lower than the torso, and nothing props the body up.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- Feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 45% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 방패가 작거나 손에 든 것처럼 보임 | `Keep everything identical, but make the tower shield much larger (chin to shin) and clearly grown into the arm: no visible hand or grip, black scab running from shoulder to shield.` |

## 창이 되어가는 초병 (`gate_sentry.png`)

근무일지를 쥔 성문 경비병. 창을 쥐던 팔이 창이 되어 간다.

첨부: 1. `art/sheets/base.png`, 2. `art/sheets/knight.png`, 3. 「어둠의 회랑」 `images/monsters/skeleton.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 3 (the sentry): this is the same person. Keep the identity: spiked kettle helmet, dark scarf over the face, dull-red tabard, scab-covered spear arm, logbook held to the chest. Redraw it in the pixel style of Image 2.

CHARACTER: "The Sentry", a gate watchman whose right arm is slowly turning into the spear it held, in a sunken medieval kingdom.
- Lean, upright adult soldier. Same height as the knight but narrower.
- Rusty kettle helmet with a small spike on top, dark scarf wrapped over nose and mouth, eyes hidden in shadow.
- Torn dull-red tabard over old mail, rope belt with a ring of keys and a small unlit lantern, worn boots.
- The NEAR arm (his right arm, closest to the viewer) is the SPEAR ARM: covered in black scab from the shoulder down, it stretches into one long, straight, dark spear with a rusty iron tip. There is no hand: arm and spear are one piece.
- The FAR arm (his left arm) is the BOOK ARM: a normal thin human arm in a dark sleeve with a pale hand, always bent, always pressing a small leather logbook to the chest.
- Mood: dutiful, exhausted, still on watch.

PLAGUE LOOK: the sickness shows as thick, cracked BLACK SCAB growing over the body like rough bark, with thin lines of dull, sickly yellow-green in the cracks. Keep the yellow-green dim and thin; it is the only accent color. This is a living person frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- He has exactly TWO arms: ONE spear arm and ONE book arm. There is exactly ONE spear in each pose, five spears in the whole image.
- Copy only the legs, torso lean and head position from Image 1. IGNORE the mannequin's arms. In its attack pose one arm trails behind the body: do NOT draw that trailing arm.
- The spear arm is the same arm in every pose; it only swings to a new angle. When it points forward, there is nothing at its old place: no second spear, no spare arm, no spike behind the back.
- Black scab grows only on the spear arm, never on the book arm.

POSES, left to right, always facing RIGHT
1. IDLE: standing at attention but sagging, spear arm hanging down with the tip near the front foot, logbook held to the chest.
2. ATTACK: long forward lunge, back leg stretched. The one spear arm is thrust straight out to the right at shoulder height. The book arm stays bent with the logbook on the chest. Behind the back, on the left side, there is ONLY tabard cloth and the back leg. Keep the spear short enough to stay inside this pose's own fifth.
3. HIT: torso and head thrown back to the left, spear arm swung up across the body, logbook still clutched.
4. DODGE: weight on the back leg, body leaning away to the left, spear arm pulled in close.
5. DOWN: lying face-down flat, head to the right, spear arm stretched along the ground beside the body, logbook under the other hand. The TORSO itself rests flat on the ground line. No weapon, shield or limb reaches lower than the torso, and nothing props the body up.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- Feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 45% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 공격 자세에 창이 두 개 | `Edit only pose 2 (the attack). It wrongly has two spears. Delete the spear arm that hangs down behind the back on the left side, and fill that spot with transparent background and the edge of the torso and tabard. Keep the one spear that points forward to the right, and keep the other hand holding the logbook. Do not change anything else in the image.` |
| 찌르는 창이 옆 자세에 닿음 | `Keep everything identical, but shorten the spear in pose 2 so there is a clear empty gap before pose 3.` |
| 해골이나 언데드처럼 보임 | `This is a living man, not undead. Remove any skull or bones. The face is only shadow and a dark scarf.` |

## 회랑의 갈고리꾼 (`gate_hook.png`)

성문의 쇠사슬을 감아올리던 일꾼. 뒷줄을 앞으로 끌어낸다.

첨부: 1. `art/sheets/base.png`, 2. `art/sheets/knight.png`, 3. `art/sheets/hook_brute.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 3 (hook brute): this new character has the same big build and does the same job, but is a DIFFERENT person. Match its body size, not its clothes or face.

CHARACTER: "The Chain Hauler", a huge laborer who used to winch the castle gate up and down, in a sunken medieval kingdom.
- Massive, thick-armed adult with a big belly and a bent back from years at the winch. About 1.3 times the size of the knight.
- Bald head wrapped in a dirty linen band that covers the eyes, short grey beard. No mask, no hood.
- Bare scarred shoulders, a wide leather winch harness with iron rings across the chest, coarse grey-blue work trousers, bare feet wrapped in rags.
- A heavy rusty gate chain is wound around the waist and FRONT forearm and ends in one large iron gate hook. Where the chain touches the arm, black scab has grown over the links so they can no longer be taken off.
- BACK hand is empty, a big rough fist.
- Colors: cold grey-blue and slate, clearly different from the brown hook brute.

PLAGUE LOOK: the sickness shows as thick, cracked BLACK SCAB growing over the body like rough bark, with thin lines of dull, sickly yellow-green in the cracks. Keep the yellow-green dim and thin; it is the only accent color. This is a living person frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- He has exactly TWO arms. There is exactly ONE chain and ONE hook in each pose, always on the front arm. The other hand never holds a second hook.
- Copy the legs, torso lean and head position from Image 1, but follow the pose text below for the arms.

POSES, left to right, always facing RIGHT
1. IDLE: slumped heavy stance, hook hanging from the front hand on a short length of chain.
2. ATTACK: wide step forward, front arm swung out to the right, hook just leaving the hand on a SHORT bit of chain, back fist pulling the chain.
3. HIT: belly and head thrown back to the left, front arm flung up, chain rattling loose against the body.
4. DODGE: clumsy half-crouch, shoulders hunched, forearms crossed in front of the chest.
5. DOWN: lying on the belly, head to the right, arms spread, hook and chain lying flat beside the body. The TORSO itself rests flat on the ground line. No weapon, shield or limb reaches lower than the torso, and nothing props the body up.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- Feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 55% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 1스테이지 갈고리병과 비슷함 | `Keep the pose and size, but make this clearly a different person: linen band over the eyes, grey beard, winch harness, cold grey-blue clothes, no hood and no metal mask.` |

## 찢긴 속삭임들 (`whispers.png`)

글자가 빛나는 찢긴 종이들이 사람처럼 뭉쳐 움직인다. 빠르고 잘 피한다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/bat.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the whispers): this is the same creature. Keep the identity: torn old parchment pages and scrolls with faint yellow-green writing. Redraw it in the pixel style of Image 1.

CHARACTER: "The Torn Whispers", a swarm of ripped parchment pages that clings together in the rough shape of a hunched person, in a sunken medieval kingdom.
- One single CONNECTED mass of torn pages, curled scrolls and scraps. Pages overlap or touch each other everywhere, so the silhouette is one solid piece. No loose scraps floating apart.
- The mass hints at a small hunched figure: a bowed head of folded pages, two ragged sleeve-like arms, and a trailing lower end of paper strips that touches the ground.
- No face. One curled hole in the head page suggests an open, whispering mouth.
- Dirty tan and brown parchment with burnt edges. Lines of unreadable scribbles in dull yellow-green, dim and thin. No real letters.
- About three quarters of the knight's height, light and narrow.
- Mood: restless, secretive, many voices at once.

POSES, left to right, always facing RIGHT
1. IDLE: pages bunched upright, head bowed, paper strips resting on the ground.
2. ATTACK: the whole mass leans far to the right, both paper arms stretched forward, head page opened wide as if whispering loudly.
3. HIT: bent sharply back to the left, pages ruffled and creased but still attached.
4. DODGE: twisted thin and narrow like a turning page, almost edge-on, swaying to the left.
5. DOWN: a low flat heap of limp pages lying on the ground, wide and thin, writing gone dark. The heap itself rests on the ground line.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The bottom of poses 1-4 and the heap of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Upright shape about 38% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 종이가 흩어져 따로 떠 있음 | `Keep the design, but pull all scraps together: every page must touch or overlap its neighbour so that each pose is one connected shape. Remove all floating pieces.` |
| 읽을 수 있는 글자가 나옴 | `Replace all readable letters with meaningless scratched scribbles.` |

## 옭아맨 통곡 (`wail.png`)

손들이 엉킨 창백한 덩어리. 아무나 옭아매 기절시킨다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/ghost.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the wail): this is the same creature. Keep the identity: pale swollen cloud-like body, several grasping hands, three small dim lights. Redraw it in the pixel style of Image 1: darker, dirtier and not cute.

CHARACTER: "The Binding Wail", a pale, swollen knot of mist and grasping hands that wraps around people's ankles, in a sunken medieval kingdom.
- One single CONNECTED rounded mass like knotted wet cloth and thick fog, dirty bluish grey-white with dark blue-grey shadows.
- Four or five human-looking pale hands grow out of the mass and grip the mass itself, as if holding in a scream. Hands are thin and tense, not puffy cartoon gloves.
- In the middle a dark hollow with three tiny, dim, pale-yellow lights. No proper face, no smile.
- Rope-like tendrils twist down from the bottom and rest on the ground, so the body does not float.
- About three quarters of the knight's height and as wide as the knight.
- Mood: grief, suffocation. NOT cute, NOT a cartoon ghost, no white sheet.

POSES, left to right, always facing RIGHT
1. IDLE: slumped round shape resting on its coiled tendrils, hands clutching itself.
2. ATTACK: body stretched to the right, two arms and one thick tendril reaching forward to grab, dark hollow wide open.
3. HIT: squashed and bent back to the left, hands spread open, tendrils lifted at the front.
4. DODGE: pressed low and flattened to about two thirds of its height, sliding to the left.
5. DOWN: a deflated, flat, wrinkled heap on the ground, hands lying limp and open, the three lights gone out. The heap itself rests on the ground line.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The bottom of poses 1-4 and the heap of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Upright shape about 38% of the canvas height.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 귀엽거나 만화 같음 | `Make it much darker, dirtier and more unsettling: thin tense human hands, wet knotted texture, heavy blue-grey shadows. No round cartoon gloves, no cute eyes.` |
| 공중에 떠 있음 | `Keep everything identical, but let the coiled tendrils rest on the ground line in poses 1 to 4.` |

## 감시자의 석판 (`watcher.png`)

보스. 성문 앞 맹세의 석판. 눈을 뜨고 서약을 강요한다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/watchertablet.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the tablet): this is the same boss. Keep the identity: tall cracked stone slab, one huge red-orange eye with a slit pupil in the middle, glowing carved signs. Redraw it in the pixel style of Image 1.

CHARACTER: "The Watcher's Tablet", an ancient oath stone that has stood before the castle gate since the kingdom was founded. It was never human.
- A tall, heavy, cracked grey-brown stone slab with a rough pointed top, moss in the lower cracks. Huge: about 1.8 times the knight's height.
- One huge red-orange eye with a vertical slit pupil sits in the middle, framed by stone eyelids carved in rings. The eye looks to the RIGHT.
- Rows of simple carved signs that glow dull orange. Meaningless symbols, no real letters.
- It HOVERS in the air. It has no base, no pedestal and no rubble around its foot: the underside is torn out of the ground and narrows down to one jagged, pointed tip of broken rock with a little hanging moss.
- Any stone splinters stay attached to the edges of the slab. NO pieces floating around it.
- No arms, no legs, no mouth, no face apart from the eye.
- Colors: dark weathered stone; the eye and the signs are the only bright parts.

POSES, left to right, always facing RIGHT
1. IDLE: hovering upright, eye half open and calm, signs glowing faintly.
2. ATTACK: slab tilted slightly forward to the right, eye wide open and at its brightest, signs brighter. No beam or rays.
3. HIT: slab rocked back to the left, eyelids squeezed almost shut, a fresh crack across the stone.
4. DODGE: turned to a narrow three-quarter view, eyelids closed to a thin line, signs dark.
5. DOWN: broken into three or four big slabs that lie flat in one low heap, all touching each other, eye grey and lifeless, signs gone dark. The heap itself rests on the ground line and is no wider than its own fifth of the canvas.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The pointed lower tip of poses 1-4 and the heap of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Slab about 62% of the canvas height, from the top to the pointed tip.
- Each pose stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 받침이 평평해서 땅에 선 것처럼 보임 | `Keep everything identical, but in poses 1 to 4 remove the flat rubble base. The underside must narrow down to one jagged pointed tip of broken rock, as if the slab was torn out of the ground and hovers.` |
| 돌 조각이 떠다님 | `Remove every floating stone piece. Keep only the slab itself, with all splinters attached to its edges.` |
| 눈에서 빛줄기가 나감 | `Remove all beams, rays and halo effects. Only the eye and the carved signs may be bright.` |

## 모두에게 쓰는 수정 문장

| 문제 | 이어서 보낼 문장 |
|---|---|
| 자세끼리 붙음 | `Keep everything identical, but shrink the horizontal reach of each pose so there is a clear empty gap between all five figures.` |
| 쓰러진 자세가 떠 보임 | `Keep everything identical, but in pose 5 lower the body so the torso itself lies on the ground line. Nothing may hang below it.` |
| 픽셀이 뭉개지고 매끈함 | `Redraw with the same large, crisp square pixels and thick dark outline as the knight reference. No smooth gradients or painterly blur.` |
| 배경이 투명하지 않음 | `Same image, fully transparent background (real alpha), no checkerboard pattern drawn in.` |
| 너무 밝고 선명함 | `Make it darker and more desaturated, like the knight reference. Keep only the small accent color.` |
