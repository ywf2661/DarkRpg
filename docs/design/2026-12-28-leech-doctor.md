# 신규 영웅 「거머리 의사」 기획

작성: 2026-12-28 · 상태: **구현함** (2026-12-28). 수치는 `2026-12-28-difficulty.md`와 함께 맞췄다

> 병동에서 혼자 걸어 나온 의사. 약은 오래전에 떨어졌고, 단지에는 거머리만 남았다. "아프면 때리십시오. 피는 저쪽에 많습니다."

## 1. 왜 이 직업인가

파티의 회복을 사제 혼자 맡고 있다. 기본 파티에서 사제를 등불지기로 바꾸면 1스테이지 보스 승률이 절반 아래로 떨어진다. 사제의 자리를 대신하되, 사제와 **다르게** 고치는 직업이 필요하다.

| 후보 | 판단 |
|---|---|
| **거머리 의사**: 때리는 사람이 스스로 회복한다 | **이렇게 함**. 사제와 쓰임이 갈린다 |
| 약초사: 연고를 발라 차례마다 회복시킨다 | 뺌. 수치는 잘 맞지만 조금 다른 사제일 뿐이다 |
| 싸우는 치유사: 앞줄에서 때린 만큼 고친다 | 뺌. 앞자리에 이미 직업이 많고, 후보 중 가장 세서 수치를 맞추기 어렵다 |
| 자기 피를 나눠 준다 | 뺌. 1스테이지 보스 승률이 치유가 없는 파티보다도 낮았다 |

## 2. 능력

| 역할 이름표 | 자리 | 체력 / 속도 / 회피 |
|---|---|---|
| 사혈 | 2·3·4번 | 20 / 4 / 10% |

| 기술 | 서는 자리 → 닿는 자리 | 효과 |
|---|---|---|
| **거머리** | 2·3·4번 → 아무 적 | 1~2 피해를 주고 거머리를 붙인다. 체력이 절반 이하인 아군이 그 적을 때리면 7 회복한다 |
| **사혈침** | 2·3·4번 → 1·2번 | 2~4 피해 |

**거머리 규칙**
- 그 적의 차례가 두 번 올 때까지 남는다. 한 번에 한 적에게만 붙는다.
- 때린 사람의 체력이 최대 체력의 절반이거나 그보다 적으면 회복한다.
- 공격이 맞아야 한다. 회피당하면 회복하지 못한다. 그 공격으로 적이 쓰러져도 회복한다.
- 여럿을 치는 공격은 거머리가 붙은 적을 맞혔을 때 한 번 회복한다.
- 빈사인 아군도 그 적을 맞히면 빈사에서 벗어난다. 거머리 의사 자신도 회복한다.
- 결투가의 반격과 역병 피해는 때린 것으로 치지 않는다.
- 얼어붙은 사람은 회복하지 못한다. 「독실한」 성격과 의사의 가면은 회복량을 늘린다.
- **거머리가 붙어 있는 동안 우리 편의 치유 기술은 절반만 듣는다**(올림). 피가 묽어져서다. 지금은 사제의 「치유」 하나가 여기에 든다. 정화, 역병숙주의 체액 흡수, 처형의 피의 만찬, 장비, 회복약은 그대로다.
- 치유 기술이 아니므로 2스테이지의 「상처를 감추지 마라」를 어기지 않는다.
- 봉오리에는 붙일 수 없다. 봉오리가 되거나 전투가 끝나면 떨어진다.

**기본 규칙**
1. 항상 → 거머리 (맨 앞 적)
2. 항상 → 사혈침 (체력 낮은 적)

거머리가 이미 붙어 있으면 거머리를 쓸 수 없으므로 저절로 사혈침을 쓴다. 새 조건은 만들지 않는다.

**고유 강화**
- **굶주린 거머리**: 회복 7 → 9
- **질긴 거머리**: 거머리가 한 차례 더 남는다

### 처음 제안에서 바뀐 점

| 처음 제안 | 지금 | 까닭 |
|---|---|---|
| 때릴 때마다 5 회복 | 체력이 절반 아래일 때만 7 회복 | 늘 회복하면 피의 맹세자 같은 앞줄 딜러가 거의 다치지 않는다 |
| 사제와 함께 써도 그대로 | 함께 쓰면 치유가 절반 | 사제에 얹어 쓰는 직업이 아니라 **사제 대신** 고르는 직업이어야 한다 |

## 3. 언제 좋고 언제 나쁜가

- **좋다:** 때리는 사람이 많은 파티. 특히 다칠수록 강해지는 피의 맹세자.
- **나쁘다:** 도발만 하는 기사처럼 때리지 않는 사람은 고치지 못한다. 위급한 한 사람을 골라 살리지도 못한다.
- **사제와 함께 쓸 까닭이 적다.** 기본 파티의 궁수 대신 넣으면 1·2스테이지는 10%p쯤 오르고 3·4스테이지는 13~15%p 떨어진다.

## 4. 밸런스

구현한 뒤 실제 코드로 잰 1/2/3/4스테이지 보스 승률(%)이다. 신중하게 고르는 원정을 조합마다 900판 넘게 돌렸다. 4스테이지는 ±10%p쯤 오차가 있다.

| 나머지 세 명 | 사제 | 거머리 의사 | 치유 없음 (등불지기) |
|---|---|---|---|
| 기사, 창병, 궁수 | 41/32/37/36 | **42/35/31/23** | 20/14/10/19 |
| 사형집행인, 창병, 궁수 | 46/21/34/16 | **65/32/33/21** | - |

| 사제와 함께 | 승률 |
|---|---|
| 기사, 창병, 사제, 거머리 의사 | 53/41/24/21 |
| 사형집행인, 창병, 사제, 거머리 의사 | 69/34/32/22 |

기본 파티에서 사제와 거머리 의사는 1~3스테이지에서 비슷하고, 4스테이지는 사제가 낫다. 사형집행인 옆에서는 거머리 의사가 사제보다 낫거나 비슷하다.

**더 조정해야 할 때:** 회복량을 한 칸씩 바꾼다. 구현 전 임시 사본(1스테이지 보스 2.0배)에서는 7일 때 기사 파티가 32/39/31/29, 6이면 27/35/22/32, 8이면 34/39/34/26이었다.

## 5. 외형

- 새 부리 모양 가죽 가면을 이마로 밀어 올린 의사. 지친 맨얼굴이 보인다.
- 기름 먹인 긴 외투와 앞치마. 허리에 거머리가 든 유리 단지, 손에는 긴 사혈침.
- 색은 낡은 가죽의 갈색과 뼈색, 단지 안만 검붉다. 강령술사의 보라색과 역병숙주의 녹색은 쓰지 않는다.
- 4스테이지 병동에서 나온 사람이지만, 잠식되지는 않았다.

그림 프롬프트는 9장에 있다.

## 6. 화면

- 거머리가 붙은 적의 몸에 검붉은 거머리 두 마리가 보인다.
- 거머리는 날아가서 붙는다. 회복할 때는 적에게서 때린 사람에게 붉은 방울이 이어지고, 초록 숫자가 뜬다.
- 치유가 절반이 되면 전투 기록에 「피가 묽어 절반만 들음」이 남는다.
- 기술 설명
  - 거머리: `1~2, 거머리: 체력 절반 이하 아군이 때리면 7 회복. 그동안 치유 기술은 절반`
  - 사혈침: `적 1·2번에게 2~4`

## 7. 해금

**원정을 세 번 마치기** (전멸이든 클리어든). 사제에게 기대지 않게 하려는 직업이므로 일찍 열려야 한다. 사형집행인(1번)과 성기사(5번) 사이다. 이미 세 번 넘게 마친 사람에게는 바로 열린다.

## 8. 구현한 곳

- `prototype/autobattle.html`: `HEROES`, `PERKS`, `ALL`, `UNLOCKS`, `useSkill`(한 번에 하나), `act`(붙이기, 때린 사람 회복, 치유 절반, 차례마다 줄이기), `bloom`(다시 필 때 떼기), 적 위의 거머리 그림(`drawLeech`)
- `tools/test_battle.js`: 위 「거머리 규칙」을 하나씩
- `tools/campaign_sim.js`: `POOL`, `PR`, `LIKE`
- `docs/story.md`: 8장 해금, 10장 한 줄 소개

## 9. 그림 프롬프트 (`leech_doctor.png`)

지피티 새 대화에 아래 순서로 첨부하고 프롬프트를 붙여 넣는다. 결과는 `art/sheets/leech_doctor.png`로 저장하고 `tools/slice_sheets.py`로 잘라 `prototype/sprites/`에 넣는다. 2026-12-28에 넣었고, 기사보다 조금 작아 보이도록 비율을 4.25로 줄였다.

1. `art/sheets/base.png`
2. `art/sheets/knight.png`

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Leech Doctor", an exhausted physician who walked out of a sealed plague ward alone. The medicine ran out long ago. Only the leeches are left.
- Adult, thin, slightly stooped, a little shorter than the knight.
- A normal living human face, clearly visible: gaunt, tired, calm, dark circles under the eyes, short messy grey hair.
- A leather plague-doctor mask with a long bird beak is pushed UP onto the forehead, the beak pointing up and to the right. It never covers the face.
- A long, dark brown waxed leather coat down to the shins, open at the front.
- Over it, a long bone-colored linen apron with old brown stains. The pale apron is the largest light shape on the body and is easy to see at small size.
- Rolled-up sleeves, brown leather gloves, worn boots, a wide belt.
- ONE round glass jar hangs at the left hip on a short leather strap. Inside is murky dark red water with a few black leeches.
- ONE long steel lancet (a bloodletting needle about as long as a forearm) with a small wooden handle, held in the right hand.
- Colors: worn leather brown, bone, dull steel, and dark red ONLY inside the jar. All of them muted and a little dirty, so the character fits beside the knight. NO purple, NO violet, NO green, NO pure white, NO bright red.
- Mood: worn out, unsentimental, still working.

LIFE: a healthy, uncorrupted, living person. No glowing eyes, no dark aura, no ghosts, no gore, no blood on the skin.

ARMS AND ITEMS (very important)
- Exactly TWO arms, exactly ONE lancet and exactly ONE jar in each pose. No staff, no book, no lantern, no cross, no second weapon.
- The lancet is long and thin and must not look like a sword or a dagger.

POSES, left to right, always facing RIGHT
1. IDLE: standing slightly stooped, lancet held low in front, the other hand resting on the jar at the hip.
2. ATTACK: a step to the right, the lancet arm stretched straight out to the right at chest height, the other hand holding the jar close to the body.
3. HIT: torso and head thrown back to the left, one arm raised to protect the face, lancet held low, jar swinging on its strap but still attached.
4. DODGE: crouched and leaning back, both hands holding the jar against the chest to protect it, lancet pointing down along the body, coat pulled around the body.
5. DOWN: lying face-down flat, head to the right, lancet lying flat along the body, coat spread over the back. The mask has slid to the side of the head but still touches it. The jar is unbroken and touches the hip. The TORSO itself rests flat on the ground line. Nothing reaches lower than the torso.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- The feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 43% of the canvas height, the mask beak not included.
- Each pose, lancet included, stays inside its own fifth of the canvas width. Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every pose is one connected shape. Nothing floats apart from the body: no flying leeches, drops, sparkles, motion lines, glow or smoke (the game draws those effects itself).
- Same design, colors, proportions and pixel size in all five poses.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 가면이 얼굴을 덮음 | `Push the beak mask up onto the forehead in all five poses. The tired human face must be fully visible: eyes, nose and mouth.` |
| 사제나 역병숙주와 헷갈림 | `Make the bone-colored apron larger and clearly lighter than the dark brown coat, and make the glass jar at the hip bigger, so this character is recognized at small size.` |
| 침이 칼처럼 보임 | `Replace the blade with one thin round steel needle with a small wooden handle. No edge, no crossguard.` |
| 거머리나 핏방울이 떠다님 | `Remove every leech and drop outside the jar. Leeches appear only inside the glass jar.` |
| 매끈한 만화풍으로 나옴 | `Redraw it in the pixel style of Image 2: visible square pixels, thick near-black outline, rough textures, small realistic proportions.` |
