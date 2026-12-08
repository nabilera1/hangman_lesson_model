> 2부 · 5~6차시 수업 지도안 (구현 단계 · 본시)

## 본시 개요

| 항목 | 내용 |
| --- | --- |
| 대상·차시 | 고등학교 1학년 / 5~6차시(전체 8차시 중), 차시당 50분 / 6단계 수업 모형 중 ④ 구현 단계 |
| 차시 목표 | [5차시] 의사코드를 리스트·반복문·조건문으로 옮겨 행맨 기본 버전을 완성할 수 있다. |
| | [6차시] 하위 문제를 함수로 분리하고, 딕셔너리·2차원 리스트로 기능을 확장할 수 있다. |
| 준비물 | 학생 노트북(파이썬 3·IDLE), 수업 PPT, 예시 코드 4종, [활동지 3] 의사코드·함수 설계표, AI 활용 기록표 |
| 수업 전략 | 짝 프로그래밍(드라이버·내비게이터 10분마다 교대), 의사코드 한 줄 ↔ 코드 한 덩어리 대응, 수준별 스캐폴딩(빈칸 채우기 → 기본 → 함수 → 확장) |

## 차시당 50분 시간 배분

| 단계 | 5차시 | 6차시 |
| --- | --- | --- |
| 열기 | 동기 유발 3분 · 목표 안내 2분 | 동기 유발 3분 · 목표 안내 2분 |
| 개념 확인 | 5분 – random.choice, +, in, len, while True와 break | 5분 – def, 매개변수, return, main() 구조 |
| 탐구 1 | 10분 – 화면 출력 (그림, 밑줄 단어) | 10분 – 함수로 분리하기(리팩터링) |
| 탐구 2 | 10분 – 입력과 판정 | 10분 – 딕셔너리 적용 |
| 탐구 3 | 8분 – 종료 조건 | 8분 – 2차원 리스트 적용 |
| 점검 및 보충·심화 | 짝 점검 4분 · 보충·심화 4분 | 짝 점검 4분 · 보충·심화 4분 |
| 넓히기 | 공유 및 정리 4분 | 공유 및 정리 4분 |

## 수준별 스캐폴딩과 예시 코드

| 단계 | 파일 | 쓰임 |
| --- | --- | --- |
| 보충 | [game_행맨_빈칸채우기.py](https://github.com/nabilera1/hangman_lesson_model/blob/main/source/game_%ED%96%89%EB%A7%A8_%EB%B9%88%EC%B9%B8%EC%B1%84%EC%9A%B0%EA%B8%B0.py) | 빈칸 ①~⑩을 채우면 기본 버전 완성 (정답: [교사용](https://github.com/nabilera1/hangman_lesson_model/blob/main/teacher/game_%ED%96%89%EB%A7%A8_%EB%B9%88%EC%B9%B8%EC%B1%84%EC%9A%B0%EA%B8%B0_%EC%A0%95%EB%8B%B5.py)) |
| 5차시 | [game_행맨_1_기본.py](https://github.com/nabilera1/hangman_lesson_model/blob/main/source/game_%ED%96%89%EB%A7%A8_1_%EA%B8%B0%EB%B3%B8.py) | 리스트·반복·조건만, 입력 검사는 일부러 생략 (7차시 테스트 소재) |
| 6차시 | [game_행맨_2_함수.py](https://github.com/nabilera1/hangman_lesson_model/blob/main/source/game_%ED%96%89%EB%A7%A8_2_%ED%95%A8%EC%88%98.py) | 함수 6개 + main(), 입력 검사 포함 (1차시 체험용으로도 사용) |
| 6차시 확장 | [game_행맨_3_산출물예시.py](https://github.com/nabilera1/hangman_lesson_model/blob/main/source/game_%ED%96%89%EB%A7%A8_3_%EC%82%B0%EC%B6%9C%EB%AC%BC%EC%98%88%EC%8B%9C.py) | 딕셔너리(단어사전·점수) + 2차원 리스트(난이도표·키보드판·기록표) + 중첩 반복 |

## 버전별 코드 구조 변화

| 파일 | 코드 줄 수 | 함수 | 딕셔너리 | 2차원 리스트 | 입력 검사 |
| --- | --- | --- | --- | --- | --- |
| game_행맨_1_기본.py | 45 | 0 | 0 | 0 | 없음 |
| game_행맨_2_함수.py | 84 | 7 (main 포함) | 0 | 0 | 있음 |
| game_행맨_3_산출물예시.py | 142 | 12 | 2 (단어사전, 점수) | 2 (난이도표, 키보드판) + 실행 중 기록표 | 있음 |

> 코드 줄 수는 주석과 빈 줄을 뺀 수이며, 연수 실습 노트북의 `구조분석()`으로 직접 세어 볼 수 있습니다.

## 학생 실습 노트북

| 노트북 | 학생용 | 교사용 정답 |
| --- | --- | --- |
| 5차시 기본 버전 실습 (실습 6개) | [내려받기](https://github.com/nabilera1/hangman_lesson_model/raw/main/notebooks/5%EC%B0%A8%EC%8B%9C_%ED%96%89%EB%A7%A8_%EA%B8%B0%EB%B3%B8%EB%B2%84%EC%A0%84_%EC%8B%A4%EC%8A%B5.ipynb) · [Colab에서 열기](https://colab.research.google.com/github/nabilera1/hangman_lesson_model/blob/main/notebooks/5%EC%B0%A8%EC%8B%9C_%ED%96%89%EB%A7%A8_%EA%B8%B0%EB%B3%B8%EB%B2%84%EC%A0%84_%EC%8B%A4%EC%8A%B5.ipynb) | [정답](https://github.com/nabilera1/hangman_lesson_model/raw/main/notebooks/teacher/5%EC%B0%A8%EC%8B%9C_%ED%96%89%EB%A7%A8_%EA%B8%B0%EB%B3%B8%EB%B2%84%EC%A0%84_%EC%8B%A4%EC%8A%B5_%EC%A0%95%EB%8B%B5.ipynb) |
| 6차시 함수와 자료구조 실습 (실습 7개) | [내려받기](https://github.com/nabilera1/hangman_lesson_model/raw/main/notebooks/6%EC%B0%A8%EC%8B%9C_%ED%95%A8%EC%88%98%EC%99%80_%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0_%EC%8B%A4%EC%8A%B5.ipynb) · [Colab에서 열기](https://colab.research.google.com/github/nabilera1/hangman_lesson_model/blob/main/notebooks/6%EC%B0%A8%EC%8B%9C_%ED%95%A8%EC%88%98%EC%99%80_%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0_%EC%8B%A4%EC%8A%B5.ipynb) | [정답](https://github.com/nabilera1/hangman_lesson_model/raw/main/notebooks/teacher/6%EC%B0%A8%EC%8B%9C_%ED%95%A8%EC%88%98%EC%99%80_%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0_%EC%8B%A4%EC%8A%B5_%EC%A0%95%EB%8B%B5.ipynb) |

노트북 실습은 `input()` 없이 함수로 만들고, 바로 아래 확인 칸에서 [통과]/[다시]를 알려 줍니다. 막히면 '힌트 보기'를 펼쳐 보게 하고, 완성한 뒤에는 `.py` 게임 파일로 실제 플레이하게 합니다.
