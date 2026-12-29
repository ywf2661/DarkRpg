# 상태 표식과 기믹 그림 프롬프트

25칸짜리 그림 **한 장**으로, 이모지나 코드로 그린 도형으로 때우던 상태 표식과 기믹을 모두 만든다. 첨부: `art/sheets/effects.png`(지금 쓰는 이펙트 그림). 저장: `art/sheets/marks.png`. **적용됨 (2026-12-29)**: `python -I tools/slice_effects.py art/sheets/marks.png prototype/sprites/marks.png`로 자른다. 크기와 밝기는 그 도구의 `MARKS`·`BRIGHT`, 이름은 `prototype/autobattle.html`의 `FXN`에 적는다.

흔들림, 떨어짐, 깜빡임, 커짐과 빛 번짐은 게임이 만든다. 그림은 칸마다 한 장면이면 된다. 역병의 숫자도 게임이 쓴다.

| 칸 | 이름 | 뜻 | 전의 모습 |
|---|---|---|---|
| 1줄 1칸 | 기절 | 다음 차례를 놓침 | 💫 |
| 1줄 2칸 | 빈사 | 맞으면 죽을 수 있음 | ☠️ |
| 1줄 3칸 | 등불 표식 | 등불지기의 「비추기」. 맞을 때마다 더 아픔 | 🏮 |
| 1줄 4칸 | 가위 표적 | 칼날꽃의 가위가 겨눈 사람 | ✂️와 붉은 점선 |
| 1줄 5칸 | 얼어붙음 | 치유를 못 받음 | ❄️ |
| 2줄 1칸 | 버팀 | 방금 끌려와서 다시 끌리지 않음 | ⛓️ |
| 2줄 2칸 | 역병 | 차례마다 피해 | ☣ 글자 |
| 2줄 3칸 | 고양 | 나팔수의 「진군 나팔」. 피해와 속도 증가 | ♪ 글자 |
| 2줄 4칸 | 가둔 적 | 때리면 문이 열리는 적 | 🔑 |
| 2줄 5칸 | 방패 벽 | 뒤로 근접 공격이 못 넘어감 | 🛡️와 푸른 원 |
| 3줄 1칸 | 거머리 | 거머리 의사의 「거머리」 | 코드로 찍은 점 그림 |
| 3줄 2칸 | 가호 | 성기사의 「가호」 | 금빛 선 고리 |
| 3줄 3칸 | 응수 자세 | 결투가의 「응수 자세」 | 흰 원 |
| 3줄 4칸 | 도발 | 적의 공격을 혼자 받음 | 푸른 원 |
| 3줄 5칸 | 힘 모으기 | 굴착꾼이 다음 차례에 내리찍음 | 주황색 원 |
| 4줄 1칸 | 거미줄에 묶임 | 회피와 이동을 못 함 | 🕸️ |
| 4줄 2칸 | 가호 깨짐 | 가호가 피해를 막고 사라지는 순간 | 금빛 점 |
| 4줄 3칸 | 성스러운 망치 | 가호가 남아 있을 때의 강한 타격 | 둔기 그림과 빛 번짐 |
| 4줄 4칸 | 정화 | 사제의 「정화」 | 치유 그림을 같이 씀 |
| 4줄 5칸 | 서약을 어김 | 석판의 시선이 벌을 내림 | 불씨 그림을 같이 씀 |
| 5줄 1칸 | 매달린 쇠창살 | 간수가 노리는 자리 | 코드로 그린 도형 |
| 5줄 2칸 | 병실 창살 | 갇힌 사람 앞의 창살 | 코드로 그린 도형 |
| 5줄 3칸 | 부서진 창살 | 구출되는 순간 | 코드로 휜 선 |
| 5줄 4칸 | 사슬 | 쇠창살을 매단 사슬, 갈고리의 사슬 | 점선 |
| 5줄 5칸 | 다시 피기 | 봉오리에서 적이 다시 피는 순간 | 보랏빛 점 |

공격 기술은 이미 종류별 그림(`docs/art/effects-prompt.md`)을 나눠 쓰고 있어서 넣지 않았다.

```text
Create ONE sprite sheet with 25 separate status marks and trap objects for a 2D dark-fantasy pixel-art game, arranged in a strict grid of 5 columns and 5 rows.

REFERENCE
- Image 1 (the effect sheet of this game): copy ONLY its rendering style: chunky pixel art, visible square pixels, thick near-black outline, muted colors, gritty texture. Do NOT copy its effects.

THE 25 PICTURES, left to right, top to bottom. One picture per cell, exactly in this order.
Row 1
1. STUNNED: three dull-yellow, four-pointed stars sitting on one curved, pale swirl line, like dizziness circling a head.
2. DYING: one cracked, bone-white human skull seen from the front, with dark red eye sockets.
3. LANTERN MARK: one small, old iron hand lantern with a warm orange flame behind its glass and a carrying ring on top.
4. SHEARS AIM: one pair of big, rusty garden shears, wide open, blades pointing straight DOWN, wooden handles at the top.
5. FROZEN: one jagged lump of pale blue ice with a small, dull red heart frozen inside it. The heart is clearly visible.
Row 2
6. BRACED: one short, thick iron stake standing upright, with a heavy, rusty chain wound tightly around it twice.
7. PLAGUE: one round, swollen, yellow-green plague boil with three smaller bubbles attached to it.
8. RALLIED: one small, curved brass war horn with a short, dark red ribbon, its opening pointing to the upper right.
9. JAILER'S KEY: one big, heavy brass key standing upright, large round ring at the top, crude teeth at the bottom.
10. SHIELD WALL: one tall, rectangular wooden tower shield with a riveted iron rim, seen straight from the front.
Row 3
11. LEECH: one fat, wet, dark red leech, curved like a comma, with a paler belly and a small round mouth.
12. WARD: one flat golden halo ring seen from slightly above, so it looks like a wide ellipse. The middle of the ring is empty and transparent.
13. COUNTER STANCE: two slim steel dueling blades crossed like an X, points up, with one small white glint where they cross.
14. TAUNT: three short, thick, jagged red strokes fanning upward and joined at the bottom, like a mark of anger.
15. GATHERING STRENGTH: a low, wide patch of cracked floor stones with orange light in the cracks and a few sparks rising. Flat bottom edge, seen from the side. Not an explosion.
Row 4
16. WEB SNARE: a low, wide tangle of dirty-white, sticky spider threads lying on the ground, made to cover someone's feet. Flat bottom edge, seen from the side.
17. WARD BREAKS: a golden ring bursting into six sharp pieces that fly outward from a small ivory flash in the center.
18. HOLY HAMMER HIT: one heavy, square-cornered, ivory-gold impact burst shaped roughly like a cross, with a few stone chips attached.
19. CLEANSING: a splash of clear, pale blue holy water rising like a small crown, with three drops touching it.
20. BROKEN OATH: one wide-open, lidless eye carved from grey stone, with a burning orange-red iris and glowing cracks around it. No face.
Row 5
21. HANGING GRATE: a heavy iron grate seen straight from the front, perfectly upright and symmetrical, a little wider than tall. Seven thick vertical bars that end in sharp spikes at the BOTTOM, two horizontal iron bands across them, and one thick iron ring at the center of the top edge. No chain, no walls.
22. CELL BARS: one closed iron cell door seen straight from the front, taller than wide (3:4). A thick rectangular iron frame with five straight vertical bars. No lock, no bolt, no crossbar.
23. BROKEN CELL BARS: exactly the same door as number 22, with the same frame, size and position, but the three middle bars are bent apart to the sides and one of them is snapped, leaving a hole big enough for a person.
24. CHAIN: one perfectly straight, vertical piece of heavy, rusty iron chain. All links are identical, and the chain uses the full height of its cell.
25. REBLOOM: a burst of dark purple petals and two short, thorny green stems opening outward from the center.

STYLE
- All pictures come from the same hand as Image 1: the same pixel size, the same dark outline, the same grim, muted mood. Colors may be a little stronger than on the effects, but never neon.
- Numbers 1 to 14 are shown very small (24 to 32 pixels) next to a character on a nearly black background. Give each one big, simple, unmistakable silhouette and a light or mid-tone main color. No tiny details.
- Numbers 21 to 24 are the same rusty, blue-grey iron.
- Draw light as solid pixel shapes in two or three flat tones. No soft blur, no airbrush glow, no lens flare. The game adds glow and movement itself.

LAYOUT RULES (very important)
- Canvas: square, 1:1, as large as possible. All 25 cells have exactly the same size.
- Each picture sits in the center of its own cell and fills about 70% of it. Numbers 21 to 24 fill about 85% of the cell height. Wide, empty gaps between all pictures. Nothing touches or crosses the edge of its cell.
- The gaps between the bars in 21, 22 and 23, and the holes in 12 and 24, are fully transparent. The game shows a character behind the bars.
- Each picture is one connected shape, or pieces that touch each other.
- No people, hands or creatures, except the skull (2) and the leech (11).
- Fully transparent background (real alpha). No grid lines, frames, badges, numbers, letters, labels, shadows or ground outside the pictures.
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 칸이 밀리거나 개수가 다름 | `The sheet must have exactly 25 pictures in a strict 5 x 5 grid of equal cells, in the order of my list. Redraw the whole sheet in the same style and put one picture in the center of each cell.` |
| 옆 칸과 겹침 | `Keep every picture identical, but shrink each one to 60% of its cell, so that there is a wide empty gap between all neighbours.` |
| 창살 사이가 검게 칠해짐 | `Keep everything the same, but remove the dark fill between the iron bars in row 5, cells 1, 2 and 3. The gaps between the bars must be fully transparent.` |
| 부서진 창살이 다른 문처럼 보임 | `Redraw only row 5, cell 3: use exactly the same frame, size and position as row 5, cell 2, and change only the three middle bars.` |
| 쇠창살이 비스듬하거나 입체로 나옴 | `Redraw only row 5, cell 1: a flat iron grate seen exactly from the front, perfectly upright and symmetrical, spikes at the bottom, one ring at the top center. No perspective, no side walls.` |
| 작은 표식이 너무 복잡함 | `Simplify the pictures in rows 1 to 3: bigger shapes, fewer details, thicker outlines. Each must be recognizable at 24 pixels.` |
| 배경이 투명하지 않음 | `Same image with a fully transparent background (real alpha), without grid lines, numbers, letters and frames.` |
