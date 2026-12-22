# 행맨 게임으로 배우는 알고리즘과 프로그래밍 – 수업 모형 연수

[![학습 사이트 첫 화면: 단어를 맞혀 꽃을 피우는 화분 키우기 게임](https://raw.githubusercontent.com/nabilera1/hangman_lesson_model/main/assets/site-preview.jpg)](https://nabilera1.github.io/hangman_lesson_model/)

**[학습 사이트 열기](https://nabilera1.github.io/hangman_lesson_model/)** | [단계별 실습](https://nabilera1.github.io/hangman_lesson_model/site/steps.html) | [코드 실험실](https://nabilera1.github.io/hangman_lesson_model/site/playground.html) | [퀴즈](https://nabilera1.github.io/hangman_lesson_model/site/quiz.html) | [자료실](https://nabilera1.github.io/hangman_lesson_model/site/downloads.html)

고등학교 「정보」 알고리즘과 프로그래밍 단원 수업 모형 『행맨 게임 알고리즘을 구현해 보며 문제 해결 능력 키우기』의 연수 자료입니다. 2026년 12월 11일(금) 정보교사 연수(2시간 실습)에서 사용합니다.

단어 맞히기 놀이인 행맨(Hangman) 게임을 공통 소재로, 교수형 그림 대신 물방울을 아껴 꽃을 피우는 '화분 키우기' 그림으로 바꾼 버전을 사용합니다. 「문제 발견 → 문제 구조화 → 컴퓨팅 설계 → 구현 → 테스트 및 개선 → 공유·확장」의 6단계를 8차시 동안 수행합니다.

## 학습 사이트

**https://nabilera1.github.io/hangman_lesson_model/**

설치 없이 브라우저에서 예시 코드를 실행하고(입력 칸 지원), 차시별 퀴즈를 풀이와 함께 풀고, 자료를 내려받을 수 있습니다. 연수 중 의견은 사이트의 '소통 게시판'(퀴즈앤 보드)에서 실시간으로 나눕니다.

## 이 저장소에 들어 있는 것

| 폴더 | 내용 |
| --- | --- |
| `index.html`, `site/` | 깃허브 io 학습 사이트 (차시별 학습, 코드 실험실, 퀴즈, 자료실, 소통 게시판) |
| `pages/` | 위키독스 페이지 (연수 안내, 수업 모형, 본시 5~6차시, 테스트·평가, 활동지) |
| `source/` | 예시 코드: 기본 버전, 빈칸 채우기, 함수 버전, 산출물 예시(상·중·하), 자동 테스트, 심화 글자 빈도 |
| `teacher/` | 빈칸 채우기 정답 코드 (교사용) |
| `notebooks/` | 연수 실습 노트북, 5~6차시 학생 실습 노트북(학생용), `teacher/` 정답 노트북 |
| `training/` | 연수 슬라이드(PPTX) |
| `assets/` | 그림과 수업 사진 |

## 연수 자료 바로 내려받기

- [연수 슬라이드 (PPTX)](https://github.com/nabilera1/hangman_lesson_model/raw/main/training/%ED%96%89%EB%A7%A8_%EC%88%98%EC%97%85%EB%AA%A8%ED%98%95_%EC%97%B0%EC%88%98_2%EC%8B%9C%EA%B0%84.pptx)
- [연수 실습 노트북 (ipynb)](https://github.com/nabilera1/hangman_lesson_model/raw/main/notebooks/%EC%97%B0%EC%88%98_%EC%8B%A4%EC%8A%B5%EB%85%B8%ED%8A%B8%EB%B6%81.ipynb) · [Colab에서 열기](https://colab.research.google.com/github/nabilera1/hangman_lesson_model/blob/main/notebooks/%EC%97%B0%EC%88%98_%EC%8B%A4%EC%8A%B5%EB%85%B8%ED%8A%B8%EB%B6%81.ipynb)
- [전체 자료 한 번에 (ZIP)](https://github.com/nabilera1/hangman_lesson_model/archive/refs/heads/main.zip)

## 차시 구성

| 단계 | 차시 | 소단원 | 예시 코드·자료 |
| --- | --- | --- | --- |
| 문제 발견 | 1 | 놀이 속 알고리즘 찾기 – 행맨 체험과 프로젝트 주제 정하기 | game_행맨_2_함수.py, 활동지 1 |
| 문제 구조화 | 2 | 행맨 규칙 분해와 추상화 | 활동지 2 |
| 컴퓨팅 설계 | 3~4 | 알고리즘 설계 – 순서도·의사코드와 데이터 구조·함수 설계 | 활동지 3 |
| 구현 | 5~6 | 게임 프로그램 구현 – 기본 버전에서 함수 버전으로 (본시) | game_행맨_1_기본.py, 빈칸채우기, 2_함수, 3_산출물예시 |
| 테스트 및 개선 | 7 | 테스트 케이스로 오류 찾고 개선하기 | 행맨_테스트.py, 행맨_심화_글자빈도.py, 활동지 4 |
| 공유·확장 | 8 | 게임 시연과 코드 리뷰 – 성능 평가와 확장 | 활동지 5 |

## 저자 연락처

> 김동균(nabilera1@naver.com)  
> [teacher.wikidocs.net](https://teacher.wikidocs.net/)
