# prompt ☆

캐릭터 의상 사진을 누르면 프롬프트 칸이 열리고, 복사 버튼으로 칸 내용을 한 번에 복사할 수 있는 페이지입니다.

## 파일

| 파일 | 하는 일 |
| --- | --- |
| `data.js` | **이것만 고치면 됨.** 페어 이름, 색, 사진 경로, 프롬프트 |
| `index.html` | 페이지 뼈대 + 모바일 왼쪽 장식(☆ ♡ …) |
| `style.css` | 모양 (모바일 기본, 920px 이상이면 PC 배치) |
| `app.js` | 클릭 / 복사 / 스크롤 동작 |
| `images/` | 사진 넣는 곳 |
| `fonts/` | 이름 폰트 (MilKa: mieszkanie9, WhatOb: Buttons) |

## 사진 넣기

`images/milka/`, `images/whatob/` 폴더에 아래 이름으로 넣으면 바로 보입니다. (이름을 바꾸면 `data.js` 경로도 같이 바꾸기)

- `main.webp` : 큰 커플 사진 (세로)
- `outfit-1.webp`, `outfit-2.webp`, … : 의상(SD) 사진 (가로 3:2 칸에 맞춰 보임)
- png·jpg도 되지만 그럴 땐 `data.js` 경로의 확장자도 같이 바꾸기

## 의상 추가

`data.js`의 `outfits` 안에 `{ img: …, prompts: [ … , … ] }` 덩어리를 하나 더 넣으면 됩니다.
의상이 3개 이상이면 의상 칸만 스크롤됩니다 (화면엔 2개만 보임).

## GitHub Pages로 올리기

1. 이 폴더 내용을 저장소에 올리기
2. 저장소 **Settings → Pages → Branch: `main` / `(root)`** 저장
3. 잠시 후 `https://<아이디>.github.io/<저장소이름>/` 에서 확인
