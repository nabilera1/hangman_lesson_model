/* 브라우저 안에서 파이썬 실행하기 (Pyodide)
   - 처음 [실행]을 누를 때 한 번만 파이썬을 내려받는다 (몇 초 걸림).
   - input()을 쓰는 코드는 화면의 입력 칸으로 값을 받는다.
     (원리: 실행 전에 코드를 분석해 input()과 그것을 부르는 함수를 '기다릴 수 있는' 형태로 바꾼다.
      줄 번호는 그대로 유지되므로 오류 위치도 원래 코드 기준으로 보인다.)
   - 예시 코드 파일은 /hm/source, /hm/teacher 폴더에 미리 넣어 두어 행맨_테스트.py 도 실행된다. */
(function () {
  const CFG = window.HM_CONFIG;
  let pyPromise = null;
  let cur = null;           // 지금 출력 중인 콘솔 상태
  let pendingInput = null;  // 입력을 기다리는 중이면 {resolve, reject, box}
  let busy = false;

  const BOOT = `
import ast, sys, builtins, traceback, inspect, os

def _async_names(tree):
    """input()을 (직접 또는 다른 함수를 거쳐) 부르는 함수 이름을 모은다."""
    funcs = {}
    for n in ast.walk(tree):
        if isinstance(n, ast.FunctionDef):
            funcs.setdefault(n.name, set()).update(
                c.func.id for c in ast.walk(n) if isinstance(c, ast.Call) and isinstance(c.func, ast.Name))
    asy, changed = set(), True
    while changed:
        changed = False
        for name, calls in funcs.items():
            if name not in asy and ('input' in calls or calls & asy):
                asy.add(name); changed = True
    return asy

class _Await(ast.NodeTransformer):
    def __init__(self, asy):
        self.asy = asy
    def visit_FunctionDef(self, node):
        self.generic_visit(node)
        if node.name in self.asy:
            new = ast.AsyncFunctionDef(name=node.name, args=node.args, body=node.body,
                                       decorator_list=node.decorator_list, returns=node.returns,
                                       type_comment=node.type_comment, type_params=getattr(node, 'type_params', []))
            return ast.copy_location(new, node)
        return node
    def visit_Call(self, node):
        self.generic_visit(node)
        if isinstance(node.func, ast.Name):
            if node.func.id == 'input':
                node.func = ast.copy_location(ast.Name('__hm_input', ast.Load()), node.func)
                return ast.copy_location(ast.Await(node), node)
            if node.func.id in self.asy:
                return ast.copy_location(ast.Await(node), node)
        return node

async def __hm_input(prompt=''):
    sys.stdout.write(str(prompt)); sys.stdout.flush()
    return await __hm_js_input()

_HINTS = {
    'SyntaxError': '문법 오류: 괄호·따옴표 짝, 콜론(:), 들여쓰기를 확인하세요. 빈칸(______)이 남아 있어도 이 오류가 납니다.',
    'IndentationError': '들여쓰기 오류: 같은 블록은 같은 칸(보통 공백 4칸)만큼 들여 써야 합니다.',
    'NameError': '이름 오류: 변수·함수 이름의 철자를 확인하고, 쓰기 전에 값을 넣었는지(정의했는지) 확인하세요.',
    'IndexError': '인덱스 오류: 리스트나 문자열의 범위를 벗어난 번호를 썼습니다. 0부터 len()-1까지만 쓸 수 있어요.',
    'TypeError': '자료형 오류: 문자열과 숫자를 바로 더하거나, 함수에 넘긴 값의 개수가 맞지 않는지 확인하세요.',
    'KeyError': '키 오류: 딕셔너리에 없는 키를 찾았습니다. 키 이름(철자, 따옴표)을 확인하세요.',
    'ValueError': '값 오류: int()에 숫자가 아닌 문자열을 넣는 등 값의 형태가 맞지 않습니다.',
    'ZeroDivisionError': '0으로 나눌 수 없습니다.',
    'AttributeError': '속성 오류: 그 자료형에 없는 기능(메서드)을 불렀습니다. 예: 리스트에는 .lower()가 없어요.',
}

async def __hm_run(src, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    g = {'__name__': '__main__', '__file__': path, '__builtins__': builtins, '__hm_input': __hm_input}
    import linecache
    linecache.cache[path] = (len(src), None, src.splitlines(True), path)   # 오류 메시지에 코드 줄을 보여 주기 위해
    try:
        tree = ast.parse(src, path)
        if 'builtins.input' not in src:          # 입력을 직접 바꿔 끼우는 코드(자동 테스트)는 그대로 실행
            tree = _Await(_async_names(tree)).visit(tree)
        ast.fix_missing_locations(tree)
        code = compile(tree, path, 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        r = eval(code, g)
        if inspect.iscoroutine(r):
            await r
        return ''
    except SystemExit:
        return ''
    except BaseException as e:
        if '__HM_STOP__' in str(e):
            return '__HM_STOP__'
        frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename.startswith('/hm/')]
        lines = traceback.format_list(frames) + traceback.format_exception_only(type(e), e)
        name = type(e).__name__
        hint = _HINTS.get(name, '')
        return ('Traceback (아래로 갈수록 최근에 실행한 줄):\\n' if frames else '') + ''.join(lines) + ('\\n#HINT#' + hint if hint else '')
    finally:
        sys.stdout.flush(); sys.stderr.flush()
`;

  function loadScript(src) {
    return new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = () => no(new Error('스크립트를 불러오지 못했습니다: ' + src));
      document.head.append(s);
    });
  }

  function write(text, cls) {
    if (!cur) return;
    if (cur.size > 300000) { if (!cur.cut) { cur.cut = true; add('\n[출력이 너무 길어 일부를 생략합니다]\n', 'sys'); } return; }
    cur.size += text.length;
    add(text, cls);
  }
  function add(text, cls) {
    const el = cur.el;
    if (cls) { const s = document.createElement('span'); s.className = cls; s.textContent = text; el.append(s); }
    else el.append(document.createTextNode(text));
    el.scrollTop = el.scrollHeight;
  }

  async function boot(statusEl) {
    if (!pyPromise) {
      pyPromise = (async () => {
        await loadScript(CFG.pyodide + 'pyodide.js');
        const py = await loadPyodide({ indexURL: CFG.pyodide });
        const dec = new TextDecoder(), decErr = new TextDecoder();
        py.setStdout({ write: (buf) => { write(dec.decode(buf, { stream: true })); return buf.length; } });
        py.setStderr({ write: (buf) => { write(decErr.decode(buf, { stream: true }), 'err'); return buf.length; } });
        py.setStdin({ stdin: () => window.prompt('입력') });
        // 예시 코드 파일을 파이썬 파일 시스템에 넣어 두기
        const src = window.HM_SOURCES || {};
        for (const [p, code] of Object.entries(src)) {
          const full = '/hm/' + p, dir = full.slice(0, full.lastIndexOf('/'));
          py.FS.mkdirTree(dir);
          py.FS.writeFile(full, code);
        }
        py.globals.set('__hm_js_input', () => new Promise((resolve, reject) => askInput(resolve, reject)));
        py.runPython(BOOT);
        py.runPython("import os; os.chdir('/hm/source') if os.path.isdir('/hm/source') else None");
        return py;
      })();
      pyPromise.catch(() => { pyPromise = null; });
    }
    return pyPromise;
  }

  function askInput(resolve, reject) {
    const box = document.createElement('input');
    box.type = 'text';
    box.setAttribute('aria-label', '프로그램 입력');
    box.autocomplete = 'off';
    cur.el.append(box);
    cur.el.scrollTop = cur.el.scrollHeight;
    box.focus({ preventScroll: false });
    pendingInput = { resolve, reject, box };
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        const v = box.value;
        const shown = document.createElement('span');
        shown.className = 'typed'; shown.textContent = v + '\n';
        box.replaceWith(shown);
        pendingInput = null;
        resolve(v);
      }
    });
  }

  function stop() {
    if (pendingInput) {
      const p = pendingInput; pendingInput = null;
      p.box.remove();
      p.reject(new Error('__HM_STOP__'));
    }
  }

  async function run(code, consoleEl, path) {
    if (busy) {                       // 다른 칸이 실행 중이면 그 실행을 멈추고 끝날 때까지 기다린다
      stop();
      for (let i = 0; i < 50 && busy; i++) await new Promise((r) => setTimeout(r, 40));
      if (busy) return;
    }
    busy = true;
    consoleEl.classList.add('show');
    consoleEl.textContent = '';
    cur = { el: consoleEl, size: 0 };
    let py;
    try {
      if (!pyPromise) add('파이썬을 준비하는 중입니다. 처음 한 번만 몇 초 걸려요...\n', 'sys');
      py = await boot();
      if (consoleEl.firstChild && consoleEl.textContent.startsWith('파이썬을 준비')) consoleEl.textContent = '';
    } catch (e) {
      add('파이썬을 불러오지 못했습니다. 인터넷 연결을 확인하거나, Colab에서 실행해 보세요.\n' + e.message, 'err');
      busy = false; return;
    }
    try {
      const runFn = py.globals.get('__hm_run');
      const msg = await runFn(code, path);
      runFn.destroy();
      if (msg === '__HM_STOP__') add('\n[실행을 멈췄습니다]\n', 'sys');
      else if (msg) {
        const [err, hint] = msg.split('#HINT#');
        if (consoleEl.textContent && !consoleEl.textContent.endsWith('\n')) add('\n');
        add(err.replace(/\s+$/, '') + '\n', 'err');
        if (hint) add('도움말: ' + hint + '\n', 'hint');
      } else if (!consoleEl.textContent) add('[출력 없이 실행을 마쳤습니다]\n', 'sys');
    } catch (e) {
      add('\n' + String(e.message || e) + '\n', 'err');
    } finally {
      if (pendingInput) stop();
      busy = false;
    }
  }

  window.HM_PY = { run, stop, boot };
})();
