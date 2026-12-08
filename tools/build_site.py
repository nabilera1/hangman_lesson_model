"""깃허브 io 사이트용 데이터 만들기

source/, teacher/ 폴더의 파이썬 코드를 site/data/sources.js 한 파일에 담는다.
사이트의 코드 칸과 코드 실험실은 이 파일에서 코드를 읽으므로,
예시 코드를 고친 뒤에는 저장소 최상위 폴더에서 아래 명령을 한 번 실행하면 된다.

    python tools/build_site.py
"""
import json
import pathlib

기준 = pathlib.Path(__file__).resolve().parent.parent     # 저장소 최상위 폴더
코드모음 = {}
for 폴더 in ['source', 'teacher']:
    for 파일 in sorted((기준 / 폴더).glob('*.py')):
        경로 = f'{폴더}/{파일.name}'                       # 예: source/game_행맨_1_기본.py
        코드모음[경로] = 파일.read_text(encoding='utf-8')

출력 = 기준 / 'site' / 'data' / 'sources.js'
출력.parent.mkdir(parents=True, exist_ok=True)
출력.write_text('/* tools/build_site.py 가 만든 파일입니다. 직접 고치지 마세요. */\n'
              'window.HM_SOURCES = ' + json.dumps(코드모음, ensure_ascii=False, indent=1) + ';\n',
              encoding='utf-8')
print(f'{len(코드모음)}개 파일 → {출력.relative_to(기준)}')
