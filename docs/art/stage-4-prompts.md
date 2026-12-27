# 4스테이지 그림 프롬프트

굴착꾼 · 간병인 · 얼어붙은 외침 · 잭 · 어릿광대 · 간수 · 역병숙주 · 병동 배경

## 쓰는 법

1. 그림마다 **지피티 새 대화**를 연다.
2. 각 항목에 적힌 그림을 **순서대로** 첨부하고 프롬프트를 붙여 넣는다. 「어둠의 회랑」 그림은 `dungeon-crawler` 저장소의 `images/`에 있다.
3. 결과를 `art/sheets/<파일 이름>.png`로 저장하고 `tools/slice_sheets.py`로 자른다. 크기가 어긋나면 `SCALE_BY_NAME`에 비율을 추가한다.
4. 자세마다 **한 덩어리로 이어져** 있어야 한다. 자르는 도구가 가장 큰 덩어리 5개를 몸으로 보기 때문이다.
5. 넣을 때 `autobattle.html`의 `FOES`(dg, nu, sc, jk, cl, wd)와 `HEROES.plague`에서 `spr`를 새 이름으로 바꾸고 임시 색(`wash`, `tint`)을 지운다. `pose`는 모두 `[0,1,2,3,4]`로 맞추고 `DOWN_Y`도 본다.
6. 굴착꾼은 피하지 않으므로 4번 자세를 **곡괭이를 치켜든 자세**로 쓴다. 넣을 때 힘을 모으는 동안(`u.wind`) 이 자세가 보이게 잇는다.
7. 적 그림에는 초록을 쓰지 않는다. 역병이 쌓인 적을 게임이 초록으로 물들이기 때문이다. 역병숙주만 예외다.
8. 배경은 `art/bg/<파일 이름>.png`로 저장하고, 게임에는 높이 846으로 줄인 WebP를 `prototype/bg/`에 넣는다. 그다음 `BG[4]`를 바꾸고 `BG_WASH`의 4번을 지운다.

## 회랑의 굴착꾼 (`digger.png`)

맨 앞의 덩치. 한 차례 곡괭이를 치켜들고, 다음 차례에 앞의 두 사람을 내리친다. 4번이 치켜든 자세라서 꼭 한눈에 알아보여야 한다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/golem.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the digger): this is the same person. Keep the identity: a huge rust-brown armored laborer with a pointed iron face hood, a torn dull-red scarf and a dim ember glow behind the chest plates. Leave out the sword, the shield, the chimneys and the smoke. Give this person a pickaxe instead. Redraw it in the pixel style of Image 1.

CHARACTER: "The Corridor Digger", a palace laborer who repaired the walls for so long that the tools and iron plates became part of the body, in the sealed isolation ward of a sunken medieval palace.
- Massive and heavy: about 1.25 times the knight's height and almost twice as wide. Broad bent back, short thick legs, huge forearms.
- Dented, rust-brown iron plates strapped over dirty work clothes. A pointed iron hood with a dark face opening and two tiny dim ember eyes.
- A torn dull-red scarf at the neck. Between the chest plates a small, dim, orange ember glow. It is the only light on the body.
- ONE big, heavy mining PICKAXE with a long wooden handle and a worn two-pointed iron head.
- Colors: rust brown, dark iron, dull red, grey dust.
- Mood: blunt, tireless, still at work. NO green anywhere on this character. In this game green means poison, and the game paints it over the enemies itself.

PLAGUE LOOK: this is a living person or creature frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- Exactly TWO arms and exactly ONE pickaxe in each pose. No sword, no shield, no second tool.
- The pickaxe head has two points and must be recognizable at first glance.

POSES, left to right, always facing RIGHT
1. IDLE: heavy bent stance, both hands on the pickaxe, its head resting low in front of the feet.
2. ATTACK: whole body bent far forward to the right, the pickaxe just slammed down in front of the feet, both hands on the handle.
3. HIT: torso rocked back to the left, one hand off the handle, pickaxe held low against the body.
4. WIND-UP: feet planted wide, both arms stretched up, the pickaxe raised HIGH and straight above the head, about to come down. This is the most important pose. It must read as a clear threat.
5. DOWN: lying face-down flat, head to the right, pickaxe lying flat on the ground in front of the hands. The TORSO itself rests flat on the ground line. No limb or tool reaches lower than the torso.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 50% of the canvas height, without the raised pickaxe.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 칼이나 방패를 들고 있음 | `Keep everything identical, but remove the sword and the shield. The only tool is one big two-pointed mining pickaxe, held with both hands.` |
| 4번이 치켜든 자세로 안 보임 | `Change only pose 4: both arms stretched straight up, the pickaxe high above the head, legs planted wide.` |
| 곡괭이가 옆 자세에 닿음 | `Keep everything identical, but shorten the pickaxe handle so that each pose stays inside its own fifth of the canvas.` |

## 빗장이 되어가는 간병인 (`ward_nurse.png`)

우리 한 사람을 병실에 가두는 적. 「어둠의 회랑」에는 없는, 새로 만든 인물이다.

첨부: 1. `art/sheets/knight.png`, 2. `art/sheets/gate_sentry.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the sentry who turns into a spear): this character belongs to the same family. Copy only the idea of the change: the arms slowly become an object. Do not copy the helmet, the red coat, the thorns or the spear.

CHARACTER: "The Caretaker Becoming a Bolt", a nurse who barred the ward doors every night until the arms stiffened into door bolts, in the sealed isolation ward of a sunken medieval palace.
- Slim, tired, upright adult. About the knight's height.
- Long, dirty bone-white linen dress and apron, a tight linen head cloth, and a cloth mask over nose and mouth. Only the shadowed eyes are visible.
- BOTH forearms have turned into thick, straight, square bars of old wood and rusty iron, like the heavy bolts that lock a door. The bars start at the elbows and end blunt. There are no hands.
- The change creeps on as dark iron bands and cracked wood grain on the shoulders and one side of the neck.
- A small iron ring with two old keys hangs from the apron string.
- Colors: dirty bone white, grey linen, dark wood, rust.
- Mood: gentle once, now only doing the duty. NO green anywhere on this character. In this game green means poison, and the game paints it over the enemies itself.

PLAGUE LOOK: this is a living person or creature frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- Exactly TWO arms. Each arm ends in ONE blunt wooden and iron bar about as long as a normal forearm and hand. No hands, no fingers, no blades, no spikes.
- No other weapon or tool.

POSES, left to right, always facing RIGHT
1. IDLE: standing straight, both bar-arms crossed low in front of the apron like a barred door.
2. ATTACK: wide step to the right, the front bar-arm driven straight forward like a bolt sliding shut.
3. HIT: torso thrown back to the left, both bar-arms raised across the chest.
4. DODGE: twisted sideways and ducked, bar-arms pulled tight to the body.
5. DOWN: lying face-down flat, head to the right, both bar-arms flat on the ground. The TORSO itself rests flat on the ground line. Nothing reaches lower than the torso.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 44% of the canvas height.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 팔이 칼이나 창처럼 뾰족함 | `Keep everything identical, but make both forearms blunt, square wooden bars with iron bands, like door bolts. No points, no blades.` |
| 손이 그대로 있음 | `Remove the hands. Both forearms end as blunt square door bolts from the elbow down.` |
| 현대 간호사처럼 보임 | `Make the clothes medieval: rough linen head cloth, long worn dress, stained apron. No cap, no cross symbol, no modern uniform.` |

## 얼어붙은 외침 (`frozen_cry.png`)

허공에 떠서 뒷줄을 노린다. 맞은 사람은 한동안 치유를 못 받는다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/wraith.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the frozen cry): this is the same being. Keep the identity: a hooded pale blue-white robe that turns into ice at the bottom, a smooth blank face, and no legs. Leave out the scroll and the violet eye. Redraw it in the pixel style of Image 1: dirtier, darker and less shiny.

CHARACTER: "The Frozen Cry", a scream that never came all the way out and froze in the air, in the sealed isolation ward of a sunken medieval palace.
- A slim hooded figure of stiff, frozen cloth, a little shorter than the knight.
- Inside the hood there is a smooth, pale, blank face with ONE feature: a wide open, dark mouth, frozen in the middle of a scream. No eyes.
- Below the waist the robe turns into cracked, jagged ice that narrows to a point. No legs, no feet.
- Two thin arms in torn, frozen sleeves.
- It HOVERS in the air. There is nothing under it: no ground, no ice block, no pedestal.
- Colors: dull ice blue, grey-white, dark blue-grey shadows. No violet, no bright cyan glow.
- Mood: silent, cold, desperate.

PLAGUE LOOK: this is a living person or creature frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- Exactly TWO arms and TWO hands. No weapon, no scroll.
- All ice pieces are attached to the body.

POSES, left to right, always facing RIGHT
1. IDLE: hovering upright, arms hanging loosely, head slightly bowed.
2. ATTACK: leaning far to the right, head pushed forward, mouth open as wide as it goes, both arms stretched back.
3. HIT: bent back to the left, one arm thrown up, a crack across the ice.
4. DODGE: twisted thin and narrow, sleeves wrapped around the body, tilted to the left.
5. DOWN: a flat heap of frozen cloth and broken ice on the ground, hood at the right end. The heap itself rests on the ground line.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The lowest ice tip of poses 1-4 and the heap of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Upright shape about 40% of the canvas height, from the hood to the lowest ice tip.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 예쁜 얼음 정령 같음 | `Make it dirtier and more unsettling: grey, stiff, torn cloth, cracked dull ice, a dark screaming mouth. No sparkle, no jewelry, no elegant patterns.` |
| 얼음 조각이 따로 떠 있음 | `Remove every loose ice shard. Each pose must be one connected shape.` |
| 다리나 발이 생김 | `Remove the legs and feet. Below the waist there is only jagged ice that narrows to a point.` |

## 회랑의 인형수집가 잭 (`doll_jack.png`)

맨 뒤에서 다친 적을 꿰매 준다. 사람 몸이 아니라, 나뭇가지 네 다리로 걷는 항아리다. 모아 둔 인형이 한눈에 보여야 한다.

첨부: 1. 「어둠의 회랑」 `images/monsters/jack.png`, 2. `art/sheets/feather_rain.png`

```text
Create a 2D game sprite sheet of ONE creature in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (the doll collector): THIS IS THE CHARACTER. Copy its body plan exactly: a big round clay pot as the whole body, FOUR long stick legs spread wide like a spider or a table, a stick arm on each side, a crooked branch rising from the lid, and dolls hanging on strings. Change only the pixel style, the moss color and the dolls, as described below.
- Image 2 (another monster of the same game): use it ONLY for the rendering style and for the layout of five poses in a row: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light. Do not copy its body, feathers or wings.

CREATURE: "Jack the Doll Collector", a walking clay pot full of dolls that still mends whatever is broken, in the sealed isolation ward of a sunken medieval palace.
- NOT A HUMAN SHAPE. There is no human torso, no waist, no hips, no shoulders, no neck and no head. It never stands on two legs. The round pot is the whole body.
- A wide, round, cracked, bone-colored clay pot with a spiral mark on the front. A heavy lid stands half open on top. Under the lid there is only darkness with two small, dim, yellow lights.
- FOUR long, thin legs made of branches tied with rope. They come out of the underside of the pot, bend at a knee and spread wide to the left and right, like the legs of a spider. All four legs are visible.
- TWO stick arms, one on each side of the pot, ending in forked twigs instead of hands.
- One crooked branch rises from the back of the lid and bends over the pot like a hook to hang things on.
- Ragged grey-blue cloth hangs under the pot.
- Colors: bone clay, dark wood, rope brown, grey-blue cloth, dull red thread. The moss is dry and brown.
- Mood: careful, lonely, wrong. NO green anywhere on this character. In this game green means poison, and the game paints it over the enemies itself.

PLAGUE LOOK: this is a living person or creature frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

DOLLS (very important)
- The creature is covered with its collection. In every pose at least SIX small handmade dolls are clearly visible: two hang from the crooked branch, one hangs from each arm, and two or three lean out over the rim of the pot, as if they were looking out of a full toy box.
- The dolls must read as DOLLS at first glance: round wooden or cloth heads with two dot eyes, wool hair, little cloth dresses or coats, limp stuffed arms and legs, visible red stitches. Each one looks a little different.
- One doll at the front of the rim wears a tiny, dull crown. It always stays in the same place.
- Each doll is about one fifth of the height of the creature, big enough to read at small size. No skulls, no bones.

LEGS, ARMS AND NEEDLE (very important)
- Exactly FOUR legs and exactly TWO arms in poses 1-4. The branch on the lid is not an arm.
- The front arm holds ONE long, rusty sewing needle with a short dull red thread. The thread runs from the needle to the pot.
- Every doll touches the pot or hangs on a visible string.

POSES, left to right, always facing RIGHT
1. IDLE: the pot rests level on its four spread legs, needle held upright, dolls hanging still.
2. ATTACK: the whole pot tips forward to the right on its four legs, the front arm stretched out with the needle pointing right, all hanging dolls swinging to the left.
3. HIT: the pot tips back to the left, the two front legs lifted off the ground, the lid thrown open but still touching the pot, dolls swinging wildly.
4. DODGE: the four legs fold outward and the pot drops low to the ground like a crab, lid pulled almost shut, dolls tucked against the pot.
5. DOWN: the pot lies cracked on its side on the ground, the four legs limp and flat, lid leaning on the opening, the dolls spilled out in front of it in one connected heap. The heap itself rests on the ground line.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The leg tips of poses 1-4 and the heap of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- The whole creature, from the leg tips to the top of the branch, is about 34% of the canvas height. Including arms, needle and dolls, no pose is wider than 17% of the canvas width.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 사람처럼 두 다리로 섬 | `Wrong body. This is not a person. Remove the human torso, hips and two legs. The body is only the round pot from Image 1, standing on FOUR long stick legs spread wide to both sides like a spider.` |
| 인형이 잘 안 보임 | `Add more dolls and make them bigger: at least six per pose, hanging from the branch and the arms and leaning out of the open pot. Round heads with dot eyes, wool hair, small cloth dresses, red stitches.` |
| 인형 머리가 해골임 | `Replace every skull with a round cloth or wooden doll head with two dot eyes and wool hair.` |
| 옆 자세와 붙음 | `Keep the design, but pull the legs and arms of each pose closer together, so that there is a clear empty gap between all five.` |

## 회랑의 어릿광대 (`jester.png`)

자기편을 한 번 더 움직이게 하는 적. 정예와 고약한 편성에 나온다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/demon.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the jester): this is the same person. Keep the identity: a two-pointed dull-red hood with iron rings, a long pale wooden mask with yellow eyes, and patched red, white and dark rags. Leave out the floating masks, the dark tentacles, the lanterns and the cage in the chest. Redraw it in the pixel style of Image 1.

CHARACTER: "The Corridor Jester", a court fool who repeats the last show for empty seats, in the sealed isolation ward of a sunken medieval palace.
- Thin, long-limbed adult, a little taller than the knight.
- A dull-red, stitched jester hood with two drooping points, each with one iron ring.
- A long, pale, cracked WOODEN MASK with one faded red stripe and two small dim yellow eyes. It is a mask, not a skull: no teeth, no nose hole.
- Patched rags in dull red, dirty white and near-black with a few checkered pieces. Long thin gloved hands.
- Two spare wooden masks are tied to the belt.
- Colors: dull red, dirty white, near-black, a little brass.
- Mood: bitter, theatrical, exhausted. NOT funny, not a circus clown. NO green anywhere on this character. In this game green means poison, and the game paints it over the enemies itself.

PLAGUE LOOK: this is a living person or creature frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- Exactly TWO arms and TWO hands with normal gloved fingers. No weapon, no staff, no lantern.
- The spare masks are tied to the belt and touch the body. Nothing floats.

POSES, left to right, always facing RIGHT
1. IDLE: standing with a slight bow, one hand on the chest, the other hand held out low.
2. ATTACK: big stage gesture to the right: a wide step, both arms thrown forward with open hands, calling for an encore.
3. HIT: torso thrown back to the left, mask turned up, hood points flying but attached.
4. DODGE: a deep, mocking bow, bent very low, one leg stretched back.
5. DOWN: lying face-down flat, head to the right, hood points spread on the ground, one arm stretched forward. The TORSO itself rests flat on the ground line. Nothing reaches lower than the torso.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 46% of the canvas height.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 가면이 해골처럼 보임 | `Change the face to a smooth, long, pale wooden mask with painted stripes and two small round eye holes. No teeth, no nose hole, no bone.` |
| 가면이 둘레에 떠다님 | `Remove all floating masks and tentacles. Only two spare masks tied to the belt may stay.` |
| 서커스 광대처럼 밝음 | `Make it darker and sadder: worn dull red, dirty white, near-black. No bright colors, no smile, no pom-poms.` |

## 열쇠 두른 간수 (`warden.png`)

보스. 붉은 빗장이 찍힌 자리에 선 사람을 가둔다.

첨부: 1. `art/sheets/knight.png`, 2. 「어둠의 회랑」 `images/monsters/hornedwarden.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.
- Image 2 (the warden): this is the same boss. Keep the identity: a tall dark hooded cloak covered with dozens of old keys, no visible face, and one small golden key among the others. Redraw it in the pixel style of Image 1.

CHARACTER: "The Warden Wrapped in Keys", the jailer who sealed the ward by order of the king and still guards rooms where nobody is left, in the sealed isolation ward of a sunken medieval palace.
- Huge: about 1.8 times the knight's height. A tall, narrow, slightly stooped figure in a long, heavy, torn, charcoal-grey cloak.
- A deep pointed hood. The inside is pure black: no face, no eyes, no horns.
- The shoulders, chest and hem are covered with dozens of old, dark, rusty KEYS of different sizes. They overlap like scales.
- ONE small, worn GOLDEN key hangs in the middle of the chest. It is the only bright spot on the whole figure.
- The front hand holds ONE enormous rusty iron key, as long as the knight is tall, like a mace. The back hand is pressed over the small golden key.
- Colors: charcoal, black, dark rust, one tiny spot of old gold.
- Mood: patient, dutiful, terribly quiet. NO green anywhere on this character. In this game green means poison, and the game paints it over the enemies itself.

PLAGUE LOOK: this is a living person or creature frozen halfway through a change: NOT undead. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- Exactly TWO arms and exactly ONE giant key in each pose, always in the front hand.
- The giant key has a round ring at the grip and a big square bit at the other end. It must read as a key, not as an axe or a hammer.
- All small keys hang on the cloak. None of them flies away.

POSES, left to right, always facing RIGHT
1. IDLE: standing tall, the giant key held upright like a staff close to the body, back hand on the golden key.
2. ATTACK: whole body leaning far to the right, the giant key swung down and forward. Everything stays inside this pose's own fifth.
3. HIT: bent back to the left, hood thrown back a little but the face still black, giant key pulled to the chest.
4. DODGE: turned sideways and narrow, cloak wrapped tight.
5. DOWN: collapsed into a long, flat heap of cloak and keys, hood at the right end, giant key lying flat in front and touching the cloak. The heap itself rests on the ground line and is no wider than its own fifth of the canvas.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The hem of poses 1-4 and the heap of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 62% of the canvas height.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 큰 열쇠가 도끼나 망치처럼 보임 | `Keep everything identical, but redraw the weapon as one clear old key: a round ring at the grip, a straight shaft, and a square bit with two notches at the end.` |
| 얼굴이나 뿔이 생김 | `Remove the face and the horns. The inside of the hood is pure black shadow.` |
| 금빛 열쇠가 여러 개 | `Only one small key is golden: the one in the middle of the chest. Make all other keys dark, rusty iron.` |

## 역병숙주 (새 영웅) (`plague_host.png`)

우리 편 영웅. 4스테이지를 깨면 열린다. 이 그림만 초록을 쓴다.

첨부: 1. `art/sheets/base.png`, 2. `art/sheets/knight.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Plague Host", a survivor who carries the sickness inside, keeps it under bandages, and lets it out on the enemy, in a plague-ridden medieval world.
- Gaunt adult with a curved back. About the knight's height, but narrower. NOT a monster and NOT a plague doctor: no beak mask, no hat.
- Head and arms wrapped in old, dirty, yellow-brown bandages. Between them only one tired eye and a little unkempt dark hair.
- A heavy, ragged, dark brown hooded cape, open at the front, over a stained linen shirt and simple trousers. Bare, bandaged feet.
- The front forearm is where the sickness lives: under loosened bandages the skin is covered with thick, cracked black scab and small, dull, yellow-green swellings.
- Three small, stoppered clay jars hang from a rope belt.
- Colors: dirty bandage yellow, dark brown, black scab, and a small amount of dull yellow-green. No violet, no bright neon green.
- Mood: ashamed, stubborn, still human.

SICKNESS LOOK: a living person. No skull, no skeleton, no exposed bones, no blood, no gore.

ARMS AND WEAPONS (very important)
- Exactly TWO arms and TWO hands. No weapon and no staff.
- The sick arm is ALWAYS the front arm, the one on the right side in the picture.

POSES, left to right, always facing RIGHT
1. IDLE: slightly bent stance, the sick front arm held against the belly by the other hand.
2. ATTACK: wide step to the right, the sick front arm thrown forward with an open palm, loose bandage ends swinging but attached.
3. HIT: torso and head thrown back to the left, both arms raised.
4. DODGE: crouched low, cape pulled around the body.
5. DOWN: lying face-down flat, head to the right, sick arm stretched forward on the ground. The TORSO itself rests flat on the ground line. Nothing reaches lower than the torso.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 44% of the canvas height.
- Each pose, weapon included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying objects, sparkles, motion lines, glow around the body or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 새부리 가면이 생김 | `Remove the beak mask and the hat. The head is wrapped in dirty bandages with one eye visible, under a ragged hood.` |
| 좀비나 미라처럼 보임 | `Make this a living, tired person: natural skin around the eye, dark hair, an upright human posture. No rotting flesh, no exposed bones.` |
| 초록 연기가 같이 그려짐 | `Remove all smoke, spores and glow. The game draws those effects itself.` |

## 병동 먼 배경 (`ward_far.png`)

맨 뒤에 깔리는 그림. 문마다 빗장이 걸린 긴 병동 복도. 꼭 필요합니다.

첨부: 1. `art/bg/garden_far.png`, 2. 「어둠의 회랑」 `images/backgrounds/dungeon2.png`

```text
Create the far background of a side-view battle scene for a 2D game: the sealed isolation ward in the annex of a sunken royal palace.

REFERENCES
- Image 1 (palace garden, the stage before this one): use the same level of haze, darkness and distance, so that both places feel like the same palace. Do not copy the garden.
- Image 2 (stone hall): use the same dark, worn stonework and pixel texture. Do not copy the corridor perspective or the chains.

STYLE: chunky dark-fantasy pixel art with visible square pixels, soft dark outlines, muted desaturated colors, gritty worn stone. Match the pixel size and gloomy mood of the reference images.

SCENE
- One long, straight ward wall seen from the front, with NO central vanishing point. High plaster and stone walls and a low vaulted ceiling with dark ribs.
- A row of heavy, closed wooden doors, all barred from the outside with thick wooden and iron bolts. Each door has one small, faded, brown-red painted mark, a simple smear and not a letter or a symbol.
- Between the doors: empty iron bed frames, torn, stained linen curtains, a wooden stool, and countless tiny scratch marks on the plaster. The scratches must not be readable.
- It was built for a palace once: worn carved cornices and cracked pale plaster over the stone.
- Light: weak, cold, grey-blue light from a few narrow, high windows with only darkness behind them. No torches, no fire.
- Colors: dirty bone white, cold grey, dark wood, a little rust.
- Mood: abandoned in one night, airless, listening.

KEEP CALM
- The characters stand in front of the area between 40% and 83% of the image height. Keep that band soft, low in contrast and fairly dark, with no bright spots.
- No bright green and no violet. No open cell with visible bars in the middle: the game draws its own cell there.
- The most detailed parts are the ceiling and the upper wall.

TECHNICAL RULES
- Fully painted from edge to edge, no transparent areas.
- The top 11% of the image is cut off on screen, and the bottom 17% is hidden by the ground layer. Put nothing important there.
- Canvas: wide landscape, 2.2:1 (1860 x 846).
- The left and right edges must continue into each other, because the game repeats the image sideways. Put nothing unique across an edge, and keep both edges equally dark.
- No people, monsters, animals, skulls or bones. No text, letters, numbers, frame or border.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 가운데로 깊어지는 복도로 나옴 | `Remove the corridor perspective. Show one long flat wall from the front with a row of closed doors at the same distance, because the image scrolls sideways.` |
| 붉은 표식이 너무 눈에 띔 | `Make the red marks smaller, older and more faded, almost brown. Change nothing else.` |
| 벽에 글자가 보임 | `Replace all readable letters with tiny, random scratch marks.` |
| 너무 밝거나 복잡함 | `Keep the same scene, but make the band between 40% and 83% of the height darker, softer and lower in contrast, so that characters stand out in front of it.` |

## 병동 바닥 (`ward_ground.png`)

인물이 밟고 서는 바닥. 위쪽은 투명해야 합니다. 꼭 필요합니다.

첨부: 1. `art/bg/bg_ground.png`

```text
Create ONLY the ground strip of a side-view battle scene for a 2D game: the old floor of a sealed palace ward.

REFERENCES
- Image 1 (ground layer): copy its layout exactly: the same strip height, the same straight top edge at the same height, everything above it transparent. Change only the material.

STYLE: chunky dark-fantasy pixel art with visible square pixels, soft dark outlines, muted desaturated colors, gritty worn stone. Match the pixel size and gloomy mood of the reference images.

SCENE
- A straight, flat floor seen from the side: large, worn, cracked floor tiles in dirty grey-white along the top, dark stone and packed earth below.
- Dust in the cracks, a few broken tiles, thin scrape marks where beds were dragged. Here and there a small scrap of linen lying flat on the top edge.
- Colors: cold grey, dirty white, almost black stone. Darker toward the bottom.

KEEP CALM
- The ground is one even strip across the whole width: no steps, holes, slopes or gaps.
- Names and health bars are written over the lower part, so keep it dark and quiet.
- No bright green, no violet, no red.

TECHNICAL RULES
- The straight top edge, where feet stand, lies at exactly 83% of the image height, measured from the top. The strip fills everything from there to the bottom edge.
- Everything above the strip is fully transparent (real alpha). No wall, mist or shadow above it.
- Canvas: wide landscape, 2.2:1 (1860 x 846).
- The left and right edges must continue into each other, because the game repeats the image sideways. Put nothing unique across an edge, and keep both edges equally dark.
- No people, monsters, animals, skulls or bones. No text, letters, numbers, frame or border.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 위쪽이 투명하지 않음 | `Same image, but everything above the ground strip must be fully transparent (real alpha). No checkerboard pattern drawn in.` |
| 바닥 높이가 안 맞음 | `Keep the design, but move the straight top edge of the ground to exactly 83% of the image height, like in the reference image, and let the ground fill everything below it.` |
| 타일이 너무 밝음 | `Make the tiles darker and dirtier, so that white text over the lower part stays readable.` |

## 병동 가구 (선택) (`ward_near.png`)

먼 배경과 바닥 사이에 끼우는 그림. 카메라가 움직일 때 깊이가 살아납니다. 없어도 됩니다.

첨부: 1. `art/bg/garden_near.png`

```text
Create ONLY the middle layer of a side-view battle scene for a 2D game: abandoned ward furniture, placed on transparency.

REFERENCES
- Image 1 (middle layer): copy its layout exactly: tall shapes at the far left and far right, only low shapes in the middle, everything else transparent. Replace the garden with ward furniture.

STYLE: chunky dark-fantasy pixel art with visible square pixels, soft dark outlines, muted desaturated colors, gritty worn stone. Match the pixel size and gloomy mood of the reference images.

SCENE
- Far left and far right: one tall folding screen or curtain rail with torn linen on each side, leaning a little.
- Next to them: a toppled iron bed frame, a small wooden medicine shelf with empty clay jars, a bucket.
- In the middle 50% of the width: only very low things, such as a crumpled blanket or a broken stool leg, no taller than 8% of the image height.
- Almost a silhouette: very dark grey and brown, with only a little detail. Darker than the characters who stand in front of it.

KEEP CALM
- The middle must stay open, because the characters fight there.
- No bright green, no violet, no red.

TECHNICAL RULES
- The shapes stand on one straight base line at 81% of the image height. Nothing goes below it.
- Everything around the shapes is fully transparent (real alpha). No mist, wall or ground.
- Canvas: wide landscape, 2.2:1 (1860 x 846).
- The left and right edges must continue into each other, because the game repeats the image sideways. Put nothing unique across an edge, and keep both edges equally dark.
- No people, monsters, animals, skulls or bones. No text, letters, numbers, frame or border.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 가운데가 막혀 있음 | `Keep the left and right sides, but clear the middle 50% of the width: only low things up to 8% of the image height may stay there.` |
| 너무 밝아서 앞으로 튀어나옴 | `Make the whole layer much darker and flatter, almost a silhouette, with less detail.` |

## 모두에게 쓰는 수정 문장

| 문제 | 이어서 보낼 문장 |
|---|---|
| 자세끼리 붙음 | `Keep everything identical, but shrink the horizontal reach of each pose so there is a clear empty gap between all five figures.` |
| 쓰러진 자세가 떠 보임 | `Keep everything identical, but in pose 5 lower the body so the torso itself lies on the ground line. Nothing may hang below it.` |
| 픽셀이 뭉개지고 매끈함 | `Redraw with the same large, crisp square pixels and thick dark outline as the knight reference. No smooth gradients or painterly blur.` |
| 배경이 투명하지 않음 | `Same image, fully transparent background (real alpha), no checkerboard pattern drawn in.` |
| 너무 밝고 선명함 | `Make it darker and more desaturated, like the knight reference. Keep only the small accent color.` |
