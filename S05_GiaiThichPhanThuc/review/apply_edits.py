# Apply OLD/NEW entries from findings_*.md files to build\body.js / build\build.js.
# Usage: python -I apply_edits.py [--dry] [--skip ID,ID,...] findings_R1.md findings_R2.md ...
# Each entry: "### ID", a "- Where: body.js|build.js line N" line, then OLD/NEW fenced blocks.
import collections
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
BUILD = os.path.join(HERE, '..', 'build')

ENTRY = re.compile(r'^### +(\S+)\s*$', re.M)
BLOCK = re.compile(r'^(OLD|NEW):\s*\n```[^\n]*\n(.*?)\n```', re.M | re.S)
NUM = re.compile(r'\d+(?:[.,]\d+)*')


def entries(path):
    text = open(path, encoding='utf-8').read()
    heads = list(ENTRY.finditer(text))
    for i, h in enumerate(heads):
        chunk = text[h.end(): heads[i + 1].start() if i + 1 < len(heads) else len(text)]
        blocks = dict((k, v) for k, v in BLOCK.findall(chunk))
        if 'OLD' not in blocks or 'NEW' not in blocks:
            continue
        m = re.search(r'Where:\s*(body\.js|build\.js)', chunk)
        yield h.group(1), (m.group(1) if m else 'body.js'), blocks['OLD'], blocks['NEW']


def main(argv):
    dry = '--dry' in argv
    skip = set()
    files = []
    it = iter(a for a in argv if a != '--dry')
    for a in it:
        if a == '--skip':
            skip |= set(next(it).split(','))
        else:
            files.append(a)
    src = {n: open(os.path.join(BUILD, n), encoding='utf-8').read() for n in ('body.js', 'build.js')}
    before = dict(src)
    ok, bad = [], []
    for f in files:
        for eid, target, old, new in entries(f):
            if eid in skip:
                continue
            n = src[target].count(old)
            if n != 1:
                bad.append((eid, target, f'OLD found {n} times', old[:90]))
                continue
            if "'" in new:
                bad.append((eid, target, 'NEW has a straight apostrophe', new[:90]))
                continue
            src[target] = src[target].replace(old, new)
            ok.append(eid)
    print('applied:', len(ok), ' '.join(ok))
    for b in bad:
        print('FAILED', b)
    for n in src:
        c0 = collections.Counter(NUM.findall(before[n]))
        c1 = collections.Counter(NUM.findall(src[n]))
        lost, gained = c0 - c1, c1 - c0
        if lost or gained:
            print(f'{n}: numbers lost {dict(lost)} gained {dict(gained)}')
        print(f'{n}: {len(before[n])} -> {len(src[n])} chars')
    if not dry:
        for n in src:
            open(os.path.join(BUILD, n), 'w', encoding='utf-8', newline='\n').write(src[n])
        print('written')


if __name__ == '__main__':
    main(sys.argv[1:])
