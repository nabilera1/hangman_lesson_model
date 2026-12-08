> 4부 · 깃허브·위키독스 연동 안내

## 폴더 구조

```text
hangman_lesson_model/
├── README.md, TOC.md       저장소 안내, 목차
├── index.html, site/       깃허브 io 학습 사이트
├── .nojekyll               사이트 파일을 그대로 보여 주게 하는 빈 파일 (지우지 마세요)
├── pages/                  위키독스 페이지(md, 링크가 채워진 완성본)
├── tpl/                    페이지 원고(링크 자리 표시가 들어 있는 md)
├── assets/                 사진
├── source/                 예시 코드(py)
├── teacher/                교사용 정답 코드
├── notebooks/              실습 노트북(ipynb), teacher/ 정답 노트북
├── training/               연수 PPT
└── tools/                  페이지·노트북 생성 스크립트
```

## 1. 깃허브에 올리기

1. 깃허브에서 새 저장소를 만듭니다(Public).
2. 내려받은 zip을 풀고, 저장소 화면의 Add file → Upload files로 폴더째 끌어다 놓은 뒤 Commit changes를 누릅니다. (파일이 많으면 폴더별로 나누어 올립니다.)
3. 페이지 안의 링크는 `https://github.com/nabilera1/hangman_lesson_model` 주소를 기준으로 만들어져 있습니다. 저장소 이름이 다르면 아래 2번을 먼저 하세요.

## 2. 저장소 주소가 다를 때 링크 다시 만들기

```bash
python tools/build_pages.py 내아이디/저장소이름
```

`tpl/` 폴더의 원고(링크 자리 표시가 들어 있는 md)를 읽어 `pages/`, `README.md`, `TOC.md`의 모든 링크(보기·내려받기·Colab)를 새 주소로 바꿔 씁니다.

## 3. 위키독스에 올리기

1. 위키독스에서 새 책을 만들고, 책 관리 → 깃허브 연동에서 위 저장소를 연결합니다.
2. `TOC.md` 순서대로 페이지를 만들고 각 페이지에 `pages/` 폴더의 md 내용을 붙여 넣습니다. 페이지 제목은 목차의 제목을 그대로 씁니다(본문에는 H1 제목이 없도록 만들어 두었습니다).
3. 사진은 깃허브 raw 주소로 연결되어 있어 따로 올리지 않아도 됩니다.

## 4. Colab에서 노트북 열기

페이지의 Colab 링크를 누르면 깃허브의 노트북이 바로 열립니다. 수정한 내용을 보관하려면 파일 → Drive에 사본 저장을 누르세요.

## 5. 깃허브 io 학습 사이트 켜기

저장소에 파일을 모두 올린 뒤 한 번만 설정하면 됩니다.

1. 저장소 화면에서 Settings → 왼쪽 메뉴 Pages를 누릅니다.
2. Build and deployment의 Source를 Deploy from a branch로 두고, Branch를 `main`, 폴더를 `/ (root)`로 고른 뒤 Save를 누릅니다.
3. 1~2분 뒤 같은 화면 위쪽에 사이트 주소가 나타납니다: https://nabilera1.github.io/hangman_lesson_model/

| 바꾸고 싶은 것 | 고칠 파일 |
| --- | --- |
| 저장소 이름, 퀴즈앤 보드 주소·PIN | `site/assets/config.js` |
| 퀴즈 문제와 풀이 | `site/data/quiz.js` |
| 예시 코드 (source/, teacher/) | 코드를 고친 뒤 `python tools/build_site.py` 실행 → `site/data/sources.js`가 새로 만들어집니다 |
| 차시별 학습 페이지 | `site/lesson5.html` 등 각 HTML 파일 |

> 사이트의 코드 실행은 브라우저 안의 파이썬(Pyodide)을 씁니다. 처음 [실행]을 누를 때만 몇 초 동안 내려받고, 그 뒤에는 바로 실행됩니다. 학교 인터넷에서 cdn.jsdelivr.net 접속이 막혀 있으면 코드 실행이 되지 않으니, 그때는 Colab 링크를 이용하세요.
