# 「회랑의 입구」 배경 프롬프트

2스테이지 입장 대화(`docs/design/2026-12-30-gate-talk.md`)의 배경 **한 장**이다. 묘지 끝에 솟은 돌산 밑에 회랑의 문이 박혀 있고, 그 옆에 노인이 앉아 있다. 하늘부터 땅까지 한 장에 다 그린다. **그림 받음 (2026-12-30)**: `art/bg/entrance.png`. 땅 윗선이 높이의 86%에 있어서 24픽셀 올리고, 높이 846으로 줄여 `prototype/bg/entrance.webp`로 넣었다. 그림을 바꾸면 문의 자리(`autobattle.html`의 `DOOR_X`, `DOOR`)와 문짝을 떼어 내는 `tools/slice_door.py`의 좌표도 다시 본다.

처음 뽑은 그림은 문 뒤에 성벽이 길게 서 있었다. 왕국은 통째로 땅 밑으로 꺼졌으므로 **돌산으로 바꾼다**(사용자, 2026-12-30). 왕국이 꺼질 때 바위가 밀려 올라와 그 위를 덮었다고 본다. 문과 노인, 묘지는 마음에 들어서 그대로 두고 고친다.

1. 지피티 새 대화에 `art/bg/entrance_ref.png` **한 장만** 첨부한다. 처음 뽑은 그림에서 땅 높이와 달의 자리를 게임에 맞게 옮긴 것이다. 원본(dd 폴더의 `ddd.png`)이 아니라 이 그림을 쓴다.
2. 아래 프롬프트를 붙여 넣는다.
3. 결과를 `art/bg/entrance.png`로 저장한다(또는 dd 폴더에 넣는다).

```text
Edit Image 1. It is a background for a 2D dark-fantasy pixel-art game. Keep the picture and its style, and replace ONLY the castle wall behind the gate with a rocky mountain.

STORY: a whole kingdom sank deep into the earth in one night. While it sank, huge slabs of rock were pushed up and closed over it. Now a dark, jagged mountain of rock stands where the kingdom was, and the only thing left above the ground is one old gate at its foot. It is the entrance to a dungeon.

REPLACE
- Remove the whole castle wall: all battlements, all straight rows of bricks, on both sides of the gate and in the misty distance.
- In its place, a steep, massive mountain of dark, cracked, natural rock rises directly behind and around the gate. Layered, tilted slabs, sharp broken edges, deep cracks, loose boulders and rubble at the foot, a few dead roots.
- The mountain is highest on the right and leaves the picture at the top right corner. Its rough outline falls in uneven steps to the left and ends in low rocks and mist at about 45% of the image width. To the left of that there is only night sky, mist and the graveyard.
- The stone arch of the gate is set INTO the foot of the cliff. Natural rock presses against the arch from both sides and hangs over it, as if the mountain had grown around the gate. The arch is the only thing built by people.
- The rock is clearly natural: no bricks, no towers, no windows, no stairs, no carved faces, no other caves or openings.
- The rock is darker and lower in contrast than the gate, so that the gate, the lamp and the old man stand out.

CHANGE THE SIZE OF THE OLD MAN
- He is too big for the door. Make him about one third smaller, in the same place, in the same pose, sitting on the ground to the right of the door. The top of his hood must be at the same height as the horizontal iron band across the lower half of the door.

KEEP EXACTLY AS IN IMAGE 1
- The gate: the same place, the same size, the same round arch, raised iron portcullis and CLOSED wooden door.
- The old man: hooded, bowed head, long grey beard, both hands closed in his lap. Nothing visible in his hands.
- The small oil lamp with its orange flame to the left of the door. It is the only warm light.
- The moon, the clouds, the bare tree, the fence, the gravestones and the mist on the left half. Keep this area calm: the game places characters there.
- The ground: one straight, flat strip across the whole width. Its top edge stays at exactly the same height as in Image 1 (83% of the image height, measured from the top).
- The straight side view from the front, like a stage. No perspective into the depth.

STYLE: the same hand as Image 1. Chunky pixel art with visible square pixels, dark outlines, muted, cold, desaturated colors, gritty stone. Not a smooth painting, no soft blur.

TECHNICAL RULES
- Fully painted from edge to edge, no transparent areas.
- The same canvas and proportions as Image 1: wide landscape, 2.2:1 (1860 x 846).
- Exactly one person: the old man. No monsters, no animals, no skulls or bones.
- No text, letters, numbers, frame or border. No glowing magic, no runes, no clock, no gears.
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 성벽이 남아 있음 | `There are still bricks and battlements. Turn every part of the wall into natural, cracked rock. Only the arch around the door is built by people.` |
| 문이 산 앞에 따로 서 있음 | `The gate must be set into the cliff. Let natural rock touch and partly cover the outer edge of the arch on both sides and hang over its top.` |
| 산이 멀리 작게 보임 | `The mountain is not in the distance. Its cliff begins directly behind the gate and is taller than the picture on the right side.` |
| 노인이 아직 큼 | `Make only the old man smaller. The top of his hood must be at the height of the horizontal iron band across the lower half of the door.` |
| 산이 너무 밝거나 복잡함 | `Make the mountain darker and lower in contrast, with larger and simpler slabs, so that the gate and the old man stand out.` |
| 땅의 높이가 바뀜 | `Move the straight top edge of the ground back to exactly 83% of the image height, like in Image 1.` |
| 왼쪽 묘지가 바뀜 | `Keep the left half exactly as in Image 1. Change only the area of the castle wall.` |
| 동굴이 더 생김 | `Remove all other caves and openings. The gate is the only entrance.` |
