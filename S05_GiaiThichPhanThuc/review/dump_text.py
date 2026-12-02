# Dump a .docx as plain text, one paragraph per line, tables as " | " rows.
# Usage: python -I dump_text.py in.docx out.txt
import re
import sys
import zipfile

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
M = '{http://schemas.openxmlformats.org/officeDocument/2006/math}'


def para_text(p):
    out = []
    for el in p.iter():
        if el.tag in (W + 't', M + 't') and el.text:
            out.append(el.text)
        elif el.tag == W + 'tab':
            out.append(' ')
    return ''.join(out).strip()


def main(src, dst):
    import xml.etree.ElementTree as ET
    z = zipfile.ZipFile(src)
    root = ET.fromstring(z.read('word/document.xml'))
    body = root.find(W + 'body')
    lines = []
    for el in body:
        if el.tag == W + 'p':
            t = para_text(el)
            if t:
                lines.append(t)
        elif el.tag == W + 'tbl':
            for tr in el.iter(W + 'tr'):
                cells = [' '.join(para_text(p) for p in tc.iter(W + 'p')).strip() for tc in tr.iter(W + 'tc')]
                lines.append('  | ' + ' | '.join(cells))
    if 'word/comments.xml' in z.namelist():
        lines.append('')
        lines.append('=== COMMENTS ===')
        croot = ET.fromstring(z.read('word/comments.xml'))
        for c in croot.iter(W + 'comment'):
            who = c.get(W + 'author', '?')
            lines.append(f'[{who}] ' + ' '.join(para_text(p) for p in c.iter(W + 'p')))
    open(dst, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print(dst, len(lines), 'lines')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
