# 첫 화면 그림 프롬프트

첫 화면(`docs/design/2026-12-30-title.md`)의 배경 **한 장**. 처음 파티 넷(기사, 창병, 궁수, 사제)이 회랑의 문 앞 묘지에서 등을 맞대고 싸울 채비를 하고 있다. **지금은 쓰지 않는다**(2026-12-30): 한 번 뽑아 넣었다가(`art/bg/title.png`), 마지막에 함께한 넷이 상반신으로 겹쳐 나오는 방식으로 바꿨다(사용자). 새 프롬프트: `docs/art/title-heroes-prompt.md`

1. 지피티 새 대화에 그림 **두 장을 이 순서로** 첨부한다.
   - 1번: `art/bg/title_party_ref.png` (우리 인물 넷. 위는 온몸, 아래는 얼굴)
   - 2번: `art/bg/entrance.png` (장소와 화풍)
2. **다키스트 던전 그림은 첨부하지 않는다.** 첨부하면 자세와 배치를 따라 그린다.
3. 아래 프롬프트를 붙여 넣는다.
4. 결과를 `art/bg/title.png`로 저장한다(또는 dd 폴더에 넣는다).

## 참고한 그림과 다르게 한 것

| 다키스트 던전 그림 | 우리 그림 |
|---|---|
| 허리 위만 크게, 화면 아래에 빽빽하게 겹침 | 발끝까지 온몸이 보이고, 넷 사이에 틈이 있음 |
| 얼굴이 정면을 향함 | 넷이 저마다 다른 쪽을 봄. 아무도 우리를 보지 않음 |
| 한 덩어리로 뭉쳐 앞을 봄 | 등을 맞대고 바깥을 막음 |
| 칼을 머리 뒤로 가로질러 듦, 총을 곧게 세워 듦 | 무기는 모두 낮게, 저마다의 앞쪽으로 겨눔 |
| 붉은 빛과 횃불, 해골 더미 | 차가운 달빛, 빛은 문 옆 등잔 하나. 해골 더미 없음 |
| 검은 먹선으로 거칠게 그린 만화 | 지금 게임과 같은 픽셀 그림 |

등을 맞댄 자세는 이야기와도 맞는다. 급히 모인 넷은 서로를 믿지 않지만, 여기서는 서로에게 등을 맡길 수밖에 없다.

## 화면에서 비워 둘 곳

- **왼쪽 절반**: 제목과 버튼 네 개가 놓인다. 컴퓨터 화면은 휴대폰보다 덜 길쭉해서 그림의 왼쪽 끝이 19%쯤 잘리고, 버튼이 그림의 46%까지 덮는다. 그래서 인물은 50%보다 오른쪽에 둔다.
- **오른쪽 위 모서리**: 소리와 전체 화면 버튼이 놓인다.
- 제목 글자는 게임이 쓴다.

```text
Create ONE wide key art illustration for the title screen of a 2D dark-fantasy pixel-art game. Four ragged adventurers stand back to back at night in front of the gate of a dungeon, surrounded, ready to fight.

REFERENCES
- Image 1 shows the four characters, left to right: KNIGHT, SPEARMAN, ARCHER, PRIEST. Upper row: full body. Lower row: face. Copy their designs exactly: the same clothes, colors, headgear and weapons. Do NOT copy the standing poses of Image 1. The spearman has exactly ONE long spear, no second weapon.
- Image 2 shows the place and the rendering style: a graveyard at night, a full moon, and an old gate set into the foot of a dark rocky mountain. Use the same place, the same cold palette and the same chunky pixel-art style.

COMPOSITION
- The four form a small, outward-facing ring: back to back, each guarding a different direction. They are not a team posing for a picture. They do not trust each other, but there is no other back to lean on.
- All four are shown from head to toe, feet on the ground. There are clear gaps of background between them, so that every silhouette can be read on its own.
- The whole group stands in the RIGHT half of the picture, between 50% and 95% of the width. Two stand lower and closer to us (knight, spearman). Two stand a little farther back and higher (archer, priest).
- Nobody looks at the viewer. Every head is in profile or three-quarter view, turned to that person's own side.

THE FOUR POSES
1. KNIGHT, front left of the group, at about 55% of the width, facing LEFT. The lowest figure: he has dropped onto one knee behind his round shield. The shield is pushed forward and tilted, covering him from chin to shin. His short sword is drawn back low beside his hip, its point aimed forward under the edge of the shield.
2. SPEARMAN, front right of the group, at about 84% of the width, facing RIGHT. A long, low lunge: front knee deeply bent, back leg stretched out, torso leaning forward. Both hands drive the spear forward at hip height, pointing to the right and slightly down. The torn red-brown cloak swings behind.
3. ARCHER, back left of the group, at about 63% of the width, facing LEFT. Stands on a toppled gravestone with one foot higher than the other, body turned sideways. The bow is fully drawn, and the arrow points to the left and slightly downward, above the knight's helmet. The face stays in the shadow of the green hood.
4. PRIEST, back right of the group, at about 74% of the width, turned away from us toward the dark rocks behind: we see the back of the grey-violet cloak and the pale, gaunt face in profile, looking over the right shoulder. One arm is stretched out toward the darkness at chest height, holding the small wooden cross. The other hand grips the cloak shut at the throat.

WHAT SURROUNDS THEM
- Only a hint of the enemy: a few bony hands and the broken tips of rusty blades reach into the picture from the bottom edge and from the right edge. They are flat, almost black silhouettes, small, with no detail. No faces, no skulls, no whole skeletons.
- Behind the group stands the closed gate from Image 2, farther away and smaller, partly hidden by the group. The top of its stone arch is visible above the priest and the spearman. The mountain rises behind it and leaves the picture at the top right.
- The old man from Image 2 is NOT there.

LIGHT
- Cold, pale blue moonlight from the upper left draws a thin rim along helmets, shoulders, blades and the edge of the shield.
- The only warm light is the small oil lamp beside the gate. It puts a faint orange edge on the priest's and the spearman's backs.
- No red light, no torches, no fire, no glowing magic.

SPACE FOR THE MENU (very important)
- The LEFT half of the picture, from 0% to 48% of the width, holds the game's title and buttons. It is calm, dark and low in contrast: night sky, thin clouds, mist, a few faint gravestones and a bare tree at the far left edge. No people, no weapons, nothing bright there. The moon stands at about 42% of the width, near the top.
- The top right corner stays empty: only dark rock, no heads or weapons in the top 15% of the picture.

STYLE
- Chunky pixel art with visible, equal square pixels, dark outlines, muted, desaturated colors, worn and gritty textures, exactly like Image 2. The characters are drawn with the same pixel size as the background.
- Not a comic book, no thick black ink strokes, no hatching, no smooth digital painting, no soft blur.
- Realistic adult proportions. Tired, tense, grim people, not heroes.

DO NOT
- No half-body or waist-up crop. No crowded pile of faces. Nobody faces the viewer.
- No weapon raised above a head, held across the shoulders behind a head, or held straight up beside a face.
- No heap of skulls or bones. No plague masks, no guns.
- Exactly four people. No text, letters, logo, title, frame or border.

TECHNICAL RULES
- Fully painted from edge to edge, no transparent areas.
- Wide landscape, 2.2:1 (1860 x 846).
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 허리 위만 크게 나옴 | `Zoom out. Show all four people from head to toe with their feet on the ground. The tallest figure is about 60% of the image height.` |
| 왼쪽까지 인물이 나옴 | `Move the whole group to the right. Nothing of the four people or their weapons may be left of 50% of the image width. The left half is only dark sky, mist and faint gravestones.` |
| 넷이 한 줄로 서서 같은 쪽을 봄 | `They must stand back to back in a ring. The knight and the archer face LEFT, the spearman faces RIGHT, the priest is turned away from us toward the rocks.` |
| 얼굴이 정면을 봄 | `Nobody looks at the viewer. Turn every head into profile, toward the direction that person is guarding.` |
| 너무 빽빽하게 겹침 | `Pull the four people slightly apart, so that background is visible between them and every silhouette can be read on its own.` |
| 무기를 높이 치켜듦 | `Lower all weapons. The sword and the spear stay at hip height, the cross at chest height, the arrow points slightly downward.` |
| 옷이나 무기가 달라짐 | `Copy the four characters exactly from Image 1: the same helmets, hood, hair, clothes, colors, round shield, short sword, spear, bow and small wooden cross.` |
| 만화나 매끈한 그림처럼 보임 | `Redraw it in the exact style of Image 2: chunky pixel art, visible equal square pixels, muted colors. No ink strokes, no hatching, no smooth painting.` |
| 붉은빛이나 횃불이 들어감 | `Remove all red light, torches and fire. Only cold blue moonlight and the one small orange lamp beside the gate.` |
| 해골이 크게 나옴 | `The enemies are only a few small, almost black silhouettes of hands and broken blades at the bottom and right edges. Remove all skulls and whole skeletons.` |
| 노인이 남아 있음 | `Remove the old man beside the gate. Exactly four people.` |

## 확인할 것

- 왼쪽 절반에 제목과 버튼을 놓아도 글자가 읽히는가
- 넷이 누구인지 한눈에 알아보겠는가
- 참고한 그림과 나란히 놓았을 때 자세나 배치가 겹치는 사람이 없는가
- 무기와 손의 개수가 맞는가(활시위, 창을 쥔 두 손)
- 글자나 로고가 들어가 있지 않은가
