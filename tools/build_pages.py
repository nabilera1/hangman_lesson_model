"""tpl/ 폴더의 원고(md)에 있는 {{...}} 자리를 실제 주소로 채워 저장소 최상위에 md를 만든다.

사용법 (저장소 최상위 폴더에서):
    python tools/build_pages.py 내아이디/저장소이름
주소를 주지 않으면 기본값(REPO_NAME)을 쓴다."""
import re, pathlib, sys
from urllib.parse import quote

REPO_NAME = sys.argv[1] if len(sys.argv) > 1 else "nabilera1/hangman_lesson_model"
REPO = f"https://github.com/{REPO_NAME}"
_아이디, _저장소 = REPO_NAME.split("/")
SITE = f"https://{_아이디}.github.io/{_저장소}/"      # 깃허브 io 사이트 주소
COPYRIGHT = ("> 김동균(nabilera1@naver.com)  \n"
             "> [teacher.wikidocs.net](https://teacher.wikidocs.net/)")


def url(kind, path):
    p = quote(path)                      # 한글 파일 이름을 주소용으로 바꾸기
    return {"BLOB": f"{REPO}/blob/main/{p}", "RAW": f"https://raw.githubusercontent.com/{REPO_NAME}/main/{p}",
            "DL": f"{REPO}/raw/main/{p}", "COLAB": f"https://colab.research.google.com/github/{REPO_NAME}/blob/main/{p}",
            "TREE": f"{REPO}/tree/main/{p}"}[kind]


def expand(text):
    text = re.sub(r"\{\{(BLOB|RAW|DL|COLAB|TREE):([^}]*)\}\}", lambda m: url(m.group(1), m.group(2)), text)
    text = text.replace("{{SITE}}", SITE).replace("{{REPO}}", REPO).replace("{{COPYRIGHT}}", COPYRIGHT)
    left = re.findall(r"\{\{(?!CODE:)[^}]*\}\}", text)
    assert not left, left
    # {{CODE:source/파일.py}} → 파일 내용을 그대로 넣는다 (단계별 전체 코드 페이지용)
    text = re.sub(r"\{\{CODE:([^}]*)\}\}", lambda m: (기준 / m.group(1)).read_text(encoding="utf-8").rstrip(), text)
    return text


기준 = pathlib.Path(__file__).resolve().parent.parent      # tools/ 의 한 단계 위 = 저장소 최상위
src = 기준 / "tpl"                                          # 원고 폴더
dst = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else 기준   # 결과를 쓸 폴더
for f in sorted(src.rglob("*.md")):
    out = dst / f.relative_to(src)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(expand(f.read_text(encoding="utf-8")), encoding="utf-8")
print("pages built for", REPO)
