# 양피지 지도 그림 프롬프트

지도는 판마다 무작위라 **길·칸·지나온 길·지금 위치는 코드가 그린다.** 그림은 바탕 종이와 칸 아이콘 두 장만 만든다.

## 쓰는 법

1. 지피티에 `art/bg/bg_far.png`를 첨부하고(색감·분위기 참고용) 아래 프롬프트를 하나씩 붙여 넣는다. 두 장은 **따로** 만든다.
2. 결과를 저장한다.
   - 바탕: `art/map/parchment.png`
   - 아이콘: `art/map/icons.png`
3. 저장했다고 알려 주면 게임용으로 줄여서 `prototype/` 아래에 넣고 연결한다.
4. 2026-12-24에 넣었다. 게임용 사본: `prototype/map/parchment.jpg`(원본 크기, JPG), `prototype/map/icons.png`(768×512, 칸 256). 다시 뽑으면 `art/map/`에 저장하고 같은 방식으로 다시 만든다.
5. 바탕을 다시 뽑으면 왼쪽 위 두루마리 위치가 바뀔 수 있다. 지도 제목은 `drawMap()`에서 (156, 37)에 쓴다.

---

## 1. 바탕 — 빈 양피지 지도

```text
Create the background for a game's world-map screen: an old, EMPTY parchment map, seen flat from directly above, filling the whole image.

STYLE
- Chunky dark-fantasy pixel art with visible square pixels, matching the attached reference image's muted, desaturated, gloomy palette.
- The parchment is aged and grimy: warm tan and dirty ochre, darker brown toward the edges, faint water and wax stains, small creases and folds, a few tiny holes.
- Edges are torn and slightly burnt, darkening to near-black at the very border.

DECORATION (only near the edges, faint brown ink, hand-drawn look)
- Bottom-right corner: a simple compass rose.
- Top-left corner: an empty decorative banner/scroll cartouche with NO text inside (the game writes the title there).
- Along the left, right and bottom margins: faint small ink sketches of a medieval plague-graveyard world: leaning tombstones, Celtic crosses, bare dead trees, a crow, a broken fence.
- At the far right edge: a faint ink sketch of a dark cave-like stone gateway sinking into the ground (the entrance to the sunken kingdom).

KEEP EMPTY
- The large central area (about 80% of the width, 70% of the height) must be plain parchment texture only: no drawings, no paths, no roads, no dots, no icons. The game draws the paths and map nodes there.
- No text, letters, numbers or labels anywhere. No frame or border outside the parchment.

FORMAT: wide landscape, 2:1 (for example 1774 x 887). The parchment fills the whole canvas edge to edge.
```

### 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 가운데에 길·그림이 있음 | `Keep everything identical, but erase every drawing, path and mark from the central area. Leave only plain parchment texture there.` |
| 글자가 들어감 | `Same image, remove every letter, word and number, including inside the banner.` |
| 너무 밝고 깨끗함 | `Make the parchment older, dirtier and darker, more desaturated, like the reference image. Darker burnt edges.` |
| 픽셀이 아니라 매끈한 그림 | `Redraw as chunky pixel art with clearly visible square pixels. No smooth painterly gradients.` |

---

## 2. 칸 아이콘 6종

```text
Create a sprite sheet of SIX map icons for a dark-fantasy game's parchment world map, arranged in a grid of 3 columns x 2 rows.

STYLE (all six identical in style)
- Drawn like dark brown iron-gall ink stamped or hand-drawn onto parchment, rendered as chunky pixel art with visible square pixels.
- Mostly dark sepia-brown ink, thick confident outline, simple bold silhouette that reads clearly when small (about 40 pixels tall in the game).
- Only ONE accent color per icon where noted, muted and dark (no bright colors).
- No circle, badge or frame behind the icons. Just the ink drawing itself.

ICONS, left to right, top row then bottom row
1. BATTLE: two crossed swords.
2. ELITE: a horned skull.
3. CAMP: a small campfire on crossed logs, the flames in a dull orange accent.
4. TREASURE: a closed treasure chest, the lock and bands in a dull gold accent.
5. RECRUIT: two hands clasped in a handshake.
6. BOSS: a skull wearing a jagged crown, with a faint dull purple accent glow in the eye sockets (the necromancer who guards the entrance).

TECHNICAL RULES
- Canvas 3:2 landscape (1536 x 1024), fully transparent background (real alpha). No parchment, no scenery, no shadows behind the icons.
- Each icon centered in its own equal cell (512 x 512), filling about 70% of the cell, with a clear empty gap between icons. No icon touches another.
- No text, letters, numbers or labels.
```

### 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 배경이 투명하지 않음 | `Same image, fully transparent background (real alpha), no checkerboard pattern drawn in, no parchment behind the icons.` |
| 칸마다 크기가 다름 | `Keep the designs, but make all six icons the same size and centered in equal cells of a 3 x 2 grid.` |
| 색이 너무 화려함 | `Make all icons dark sepia ink. Keep only one small muted accent color on the campfire, chest and boss icons.` |
| 원형 배지·테두리가 생김 | `Remove every circle, badge and frame behind the icons. Only the ink drawings remain.` |

## 확인할 것

- 아이콘을 작게(40픽셀) 줄여도 무엇인지 바로 알아볼 수 있는가
- 바탕 가운데가 비어 있어서 그 위에 길과 아이콘을 그려도 지저분하지 않은가
