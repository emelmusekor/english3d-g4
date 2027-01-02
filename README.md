# 영어 3D 마을 4학년

3D 마을을 돌아다니며 친구들과 영어로 묻고 답하는 게임입니다. 4학년 영어 1단원부터 12단원까지 들어 있고, 같은 반 친구와 한 공간에 함께 들어갈 수 있습니다.

- 게임: https://emelmusekor.github.io/english3d-g4/
- 선생님 안내: https://emelmusekor.github.io/english3d-g4/teacher.html
- 우리 반 현황: https://emelmusekor.github.io/english3d-g4/dashboard.html
- 대상: 초등 4학년 영어

## 파일

| 파일 | 내용 |
|---|---|
| 맨 위 폴더의 `index.html`, `data.js`, `game.js` | 1단원 |
| `l2/` ~ `l12/` | 2단원부터 12단원. 폴더마다 `data.js`(낱말과 문장)와 `game.js`(3D 게임)가 있습니다 |
| `fun.js`, `play.js` | 모든 단원이 함께 사용하는 보석 모으기와 물건 놀이 |
| `multi.js` | 같은 반 친구와 함께 하기(최대 30명) |
| `net.js`, `net-config.js` | 반 기록 보내기와 서버 주소 |
| `watch.js` | 현황 화면에 보낼 접속 상태 |
| `teacher.html`, `dashboard.html`, `guide.html` | 선생님 화면, 우리 반 현황, 기능 소개 |
| `autotest.js` | 자동 시험. 주소 뒤에 `?autotest&stage=0`을 붙입니다 |

## 고치기

배우는 낱말과 문장은 단원 폴더의 `data.js`에서 고칩니다. 3D 장면은 인터넷에서 three.js를 받아 오므로 인터넷에 연결된 상태에서 엽니다. master 브랜치에 올리면 위 주소에 반영됩니다.
