"""렛츠올 디자인시스템 이행 변환 (2026-12-12).

저장소 루트에서 실행하면 4파일(index·404·work/onnuri-pos + css/portfolio.css)을
변환한다. 순서: 진입 HTML 토큰 링크·캐시버스터·허브 링크 제거 →
portfolio.css 루트 매핑·데드 CSS 제거·리터럴 치환 → 인라인 style 블록.
각 치환은 횟수를 assert로 검증하고, 마지막에 치환 횟수를 출력한다.
"""
import collections
import pathlib
import re

E = pathlib.Path('.')
counts = collections.Counter()

TOKENS_LINK = '<link rel="stylesheet" href="https://pyw31337.github.io/lets/sdk/lds-tokens.css?v=1.0.0">'
BASE_LINK = '<link rel="stylesheet" href="https://pyw31337.github.io/lets/sdk/lds-base.css?v=1.0.0">'


def exact(path, pairs, label):
    s = path.read_text()
    for old, new, want in pairs:
        got = s.count(old)
        assert got == want, f'{path}: {old!r} count {got} != {want}'
        s = s.replace(old, new)
        counts[label] += got
    path.write_text(s)


exact(E / 'index.html', [
    ('<link rel="stylesheet" href="css/portfolio.css?v=20261211-3">',
     TOKENS_LINK + '\n  ' + BASE_LINK + '\n'
     '  <link rel="stylesheet" href="css/portfolio.css?v=20261212a">', 1),
    ('      <a class="btn btn--pill nav__hub" href="https://pyw31337.github.io/lets/"'
     ' target="_blank" rel="noopener noreferrer">렛츠 허브 ↗</a>\n', '', 1),
    ('    <a href="https://pyw31337.github.io/lets/" target="_blank"'
     ' rel="noopener noreferrer">렛츠 허브<small lang="en">Hub</small></a>\n', '', 1),
    ('    <a class="foot__hub" href="https://pyw31337.github.io/lets/"'
     ' target="_blank" rel="noopener noreferrer">렛츠 허브로 돌아가기 ↗</a>\n', '', 1),
], 'index token links/hub removal')
exact(E / 'work/onnuri-pos.html', [
    ('  <style>', '  ' + TOKENS_LINK + '\n  ' + BASE_LINK + '\n  <style>', 1),
], 'work token links')
exact(E / '404.html', [
    ('<style>', TOKENS_LINK + '\n' + BASE_LINK + '\n<style>', 1),
], '404 token links')

FS = {'8.5': 'fs-caption, 12', '9': 'fs-caption, 12', '9.5': 'fs-caption, 12',
      '10': 'fs-caption, 12', '10.5': 'fs-caption, 12',
      '11': 'fs-caption, 12', '11.5': 'fs-caption, 12',
      '12': 'fs-caption, 12', '12.5': 'fs-caption, 12',
      '13': 'fs-sm, 13', '13.5': 'fs-sm, 13',
      '14': 'fs-body, 15', '14.5': 'fs-body, 15', '15': 'fs-body, 15',
      '15.5': 'fs-body, 15',
      '16': 'fs-lg, 17', '17': 'fs-lg, 17', '18': 'fs-lg, 17', '19': 'fs-h3, 20',
      '20': 'fs-h3, 20', '21': 'fs-h3, 20',
      '22': 'fs-h2, 24', '24': 'fs-h2, 24',
      '28': 'fs-h1, 32', '32': 'fs-h1, 32',
      '40': 'fs-display, 48', '44': 'fs-display, 48'}
SP = {'4': 'sp-1, 4', '5': 'sp-1, 4',
      '6': 'sp-2, 8', '7': 'sp-2, 8', '8': 'sp-2, 8', '9': 'sp-2, 8',
      '10': 'sp-3, 12', '11': 'sp-3, 12', '12': 'sp-3, 12', '13': 'sp-3, 12',
      '14': 'sp-4, 16', '15': 'sp-4, 16', '16': 'sp-4, 16', '17': 'sp-4, 16',
      '18': 'sp-5, 20', '20': 'sp-5, 20',
      '22': 'sp-6, 24', '24': 'sp-6, 24', '26': 'sp-6, 24', '28': 'sp-6, 24',
      '30': 'sp-8, 32', '32': 'sp-8, 32', '34': 'sp-8, 32', '36': 'sp-8, 32',
      '38': 'sp-10, 40', '40': 'sp-10, 40', '42': 'sp-10, 40',
      '44': 'sp-12, 48', '46': 'sp-12, 48', '48': 'sp-12, 48', '50': 'sp-12, 48',
      '56': 'sp-16, 64', '60': 'sp-16, 64', '64': 'sp-16, 64',
      '68': 'sp-16, 64', '72': 'sp-16, 64', '80': 'sp-16, 64'}
RADIUS = {'4': 'r-sm, 6', '5': 'r-sm, 6', '6': 'r-sm, 6',
          '7': 'r-md, 10', '8': 'r-md, 10', '9': 'r-md, 10', '10': 'r-md, 10',
          '12': 'r-lg, 16', '14': 'r-lg, 16', '16': 'r-lg, 16',
          '18': 'r-xl, 24', '20': 'r-xl, 24', '24': 'r-xl, 24', '34': 'r-xl, 24',
          '99': 'r-full, 999', '999': 'r-full, 999'}
FW = {'900': '800'}


def tok(spec):
    name, val = spec.split(', ')
    if name == 'fs-display':
        return 'var(--lds-fs-display, clamp(32px, 5vw, 48px))'
    return f'var(--lds-{name}, {val}px)'


def decl_sub(s, props, mapping, label):
    def repl(m):
        if 'clamp(' in m.group(2) or 'var(' in m.group(2) or 'calc(' in m.group(2):
            return m.group(0)

        def one(mm):
            v = mm.group(1)
            if v in mapping:
                counts[f'{label} {v}'] += 1
                return tok(mapping[v])
            return mm.group(0)
        return m.group(1) + re.sub(r'(?<![0-9.\-])([0-9]+(?:\.[0-9]+)?)px\b', one, m.group(2))
    return re.sub(r'((?:' + props + r')\s*:\s*)([^;}]+)', repl, s)


def literal_rules(s):
    s = decl_sub(s, r'font-size', FS, 'font-size')
    s = decl_sub(s, r'(?:margin|padding)(?:-[a-z]+)?|gap|row-gap|column-gap', SP, 'spacing')
    s = decl_sub(s, r'border-radius', RADIUS, 'radius')

    def fw(m):
        if m.group(2) in FW:
            counts[f'font-weight {m.group(2)}'] += 1
            return m.group(1) + FW[m.group(2)]
        return m.group(0)
    s = re.sub(r'(font-weight\s*:\s*)([0-9]+)\b', fw, s)
    s, n = re.subn(r'(min-height\s*:\s*)44px\b', r'\g<1>var(--lds-hit, 44px)', s)
    counts['min-height 44'] += n
    return s


CLAMPS = [
    ('font-size:clamp(13px,1.05vw,15px)', 'font-size:clamp(13px,1.05vw,15px)', 1),
    ('font-size:clamp(13px,1.15vw,16px)', 'font-size:clamp(13px,1.15vw,17px)', 1),
    ('font-size:clamp(15px,1.4vw,19px)', 'font-size:clamp(15px,1.4vw,20px)', 1),
    ('font-size:clamp(15px,1.5vw,20px)', 'font-size:clamp(15px,1.5vw,20px)', 1),
    ('font-size:clamp(16px,1.25vw,18px)', 'font-size:clamp(15px,1.25vw,17px)', 1),
    ('font-size:clamp(16px,1.6vw,19px)', 'font-size:clamp(15px,1.6vw,20px)', 1),
    ('font-size:clamp(17px,1.5vw,21px)', 'font-size:clamp(17px,1.5vw,20px)', 1),
    ('font-size:clamp(19px,1.8vw,23px)', 'font-size:clamp(20px,1.8vw,24px)', 1),
    ('font-size:clamp(20px,1.8vw,26px)', 'font-size:clamp(20px,1.8vw,24px)', 1),
    ('font-size:clamp(20px,2.1vw,28px)', 'font-size:clamp(20px,2.1vw,32px)', 1),
    ('font-size:clamp(21px,1.9vw,25px)', 'font-size:clamp(20px,1.9vw,24px)', 1),
    ('font-size:clamp(21px,2.1vw,28px)', 'font-size:clamp(20px,2.1vw,32px)', 1),
    ('font-size:clamp(22px,2.2vw,32px)', 'font-size:clamp(20px,2.2vw,32px)', 1),
    ('font-size:clamp(22px,2.4vw,32px)', 'font-size:clamp(20px,2.4vw,32px)', 1),
    ('font-size:clamp(22px,2vw,28px)', 'font-size:clamp(20px,2vw,32px)', 1),
    ('font-size:clamp(22px,2vw,30px)', 'font-size:clamp(20px,2vw,32px)', 1),
    ('font-size:clamp(24px,2.8vw,40px)', 'font-size:clamp(24px,2.8vw,48px)', 1),
    ('font-size:clamp(24px,3.3vw,48px)', 'font-size:clamp(24px,3.3vw,48px)', 1),
    ('font-size:clamp(26px,3vw,42px)', 'font-size:clamp(24px,3vw,48px)', 1),
    ('font-size:clamp(30px,3.4vw,48px)',
     'font-size:var(--lds-fs-display,clamp(32px,5vw,48px))', 1),
    ('font-size:clamp(22px,6vw,28px)', 'font-size:clamp(20px,6vw,32px)', 1),
    ('font-size:clamp(16px,1.5vw,19px)', 'font-size:clamp(15px,1.5vw,20px)', 1),
    ('font-size:clamp(19px,2vw,24px)', 'font-size:clamp(20px,2vw,24px)', 1),
    ('font-size:clamp(24px,3vw,38px)', 'font-size:clamp(24px,3vw,48px)', 1),
]


def apply_clamps(s, where):
    for old, new, want in CLAMPS:
        if old in s:
            assert s.count(old) == want, (where, old)
            if old != new:
                s = s.replace(old, new)
                counts['clamp bounds'] += want
    return s


p = E / 'css/portfolio.css'
exact(p, [
    ('  --font:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,system-ui,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;',
     '  --font:var(--lds-font-sans,"Pretendard Variable",Pretendard,sans-serif);\n'
     '  /* 디자인시스템 이행: 액센트 배리에이션(브랜드 네이비)만 토큰으로\n'
     '     덮어쓴다. 종이색·잉크·선 색은 자체 다크 블록이 값만 바꾸는\n'
     '     구조라 리터럴로 유지한다(다크에서 뒤집히는 토큰과 충돌). */\n'
     '  --lds-accent:#1F3A8A;--lds-accent-deep:#162C6B;\n'
     '  --lds-accent-soft:#EEF2FB;--lds-focus:#1F3A8A;', 1),
    ('  --maxw:1320px;--pad:clamp(20px,5vw,64px);--r:22px;',
     '  --maxw:var(--lds-page-max,1320px);\n'
     '  --pad:var(--lds-gutter,clamp(16px,4vw,32px));\n'
     '  --r:var(--lds-r-xl,24px);', 1),
    ('/* 861–1100px에서는 섹션 링크 6개+허브 알약이 헤더를 넘치므로 알약만 숨긴다. 이 구간은 푸터 링크로 허브에 간다. */\n'
     '@media (min-width:861px) and (max-width:1100px){.nav__hub{display:none}}\n', '', 1),
    ('.foot__hub{font-weight:700;color:var(--ink2);text-decoration:none;border-bottom:1px solid transparent}\n'
     '.foot__hub:hover{color:var(--accent-ink);border-color:currentColor}\n', '', 1),
], 'portfolio root mapping/hub css')
s = literal_rules(apply_clamps(p.read_text(), 'portfolio.css'))
for old, new in [
    ('.o-node text.e{fill:var(--ink3);font-size:var(--lds-fs-caption, 12px);',
     '.o-node text.e{fill:var(--ink3);font-size:9px;'),
    ('.v-loop text{fill:var(--ink);font-size:var(--lds-fs-caption, 12px)}',
     '.v-loop text{fill:var(--ink);font-size:9.5px}'),
    ('.chips li.is-tool .tb{width:16px;height:16px;'
     'font-size:var(--lds-fs-caption, 12px);',
     '.chips li.is-tool .tb{width:16px;height:16px;font-size:8.5px;'),
]:
    assert s.count(old) == 1, old
    s = s.replace(old, new)
    counts['diagram label exception'] += 1
p.write_text(s)

exact(E / 'work/onnuri-pos.html', [
    ('--font:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,system-ui,sans-serif;',
     '--font:var(--lds-font-sans,"Pretendard Variable",Pretendard,sans-serif);'
     '--lds-accent:#1F3A8A;--lds-accent-deep:#162C6B;--lds-accent-soft:#EEF2FB;'
     '--lds-focus:#1F3A8A;', 1),
    ('--r:22px;--maxw:1120px;--pad:clamp(20px,5vw,56px)',
     '--r:var(--lds-r-xl,24px);--maxw:var(--lds-page-max,1320px);'
     '--pad:var(--lds-gutter,clamp(16px,4vw,32px))', 1),
], 'work root mapping')
for name in ['work/onnuri-pos.html', '404.html']:
    p = E / name
    s = p.read_text()

    def style_repl(m):
        counts['inline style blocks'] += 1
        return m.group(1) + literal_rules(apply_clamps(m.group(2), name)) + m.group(3)

    s2 = re.sub(r'(<style[^>]*>)(.*?)(</style>)', style_repl, s, flags=re.S)
    assert s2 != s, name
    p.write_text(s2)

for k in sorted(counts):
    print(k, counts[k])
print('total', sum(counts.values()))
