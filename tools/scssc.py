#!/usr/bin/env python3
"""Minimal SCSS-subset compiler: $variables, nesting, & parent refs, nested @media,
// comments, @keyframes / @font-face passthrough. Usage: scssc.py in.scss out.css"""
import re, sys

def strip_comments(s):
    out, i, q = [], 0, None
    while i < len(s):
        c = s[i]
        if q:
            out.append(c)
            if c == q and s[i-1] != '\\': q = None
            i += 1; continue
        if c in '"\'': q = c; out.append(c); i += 1; continue
        if s.startswith('/*', i):
            j = s.find('*/', i + 2); i = j + 2; continue
        if s.startswith('//', i) and (i == 0 or s[i-1] != ':'):
            j = s.find('\n', i); i = len(s) if j < 0 else j; continue
        out.append(c); i += 1
    return ''.join(out)

def parse(s, i=0):
    """returns (nodes, index). node = ('decl', text) | ('block', prelude, children)"""
    nodes, buf, depth_paren, q = [], [], 0, None
    while i < len(s):
        c = s[i]
        if q:
            buf.append(c)
            if c == q: q = None
            i += 1; continue
        if c in '"\'': q = c; buf.append(c); i += 1; continue
        if c == '#' and s.startswith('#{', i):
            j = s.find('}', i); buf.append(s[i:j+1]); i = j + 1; continue
        if c == '(': depth_paren += 1
        if c == ')': depth_paren -= 1
        if depth_paren == 0 and c == '{':
            pre = ''.join(buf).strip(); buf = []
            kids, i = parse(s, i + 1)
            nodes.append(('block', pre, kids)); continue
        if depth_paren == 0 and c == ';':
            t = ''.join(buf).strip(); buf = []
            if t: nodes.append(('decl', t))
            i += 1; continue
        if depth_paren == 0 and c == '}':
            t = ''.join(buf).strip()
            if t: nodes.append(('decl', t))
            return nodes, i + 1
        buf.append(c); i += 1
    t = ''.join(buf).strip()
    if t: nodes.append(('decl', t))
    return nodes, i

def split_sel(sel):
    parts, d, cur = [], 0, ''
    for ch in sel:
        if ch in '([': d += 1
        if ch in ')]': d -= 1
        if ch == ',' and d == 0: parts.append(cur.strip()); cur = ''
        else: cur += ch
    parts.append(cur.strip())
    return [p for p in parts if p]

def resolve(parents, sel):
    kids = split_sel(sel)
    if not parents: return kids
    return [k.replace('&', p) if '&' in k else f'{p} {k}' for p in parents for k in kids]

VARS = {}
def subst(t):
    t = re.sub(r'\$([\w-]+)', lambda m: VARS.get(m.group(1), m.group(0)), t)
    return re.sub(r'#\{([^{}]*)\}', lambda m: m.group(1), t)

def emit(nodes, parents, media, out):
    decls = []
    for n in nodes:
        if n[0] == 'decl':
            t = n[1]
            m = re.match(r'\$([\w-]+)\s*:\s*(.*)$', t, re.S)
            if m: VARS[m.group(1)] = subst(m.group(2).strip()); continue
            decls.append(subst(t))
    if decls and parents:
        rule = ',\n'.join(parents) + '{' + ';'.join(decls) + '}'
        out.append((media, rule))
    for n in nodes:
        if n[0] != 'block': continue
        pre = subst(n[1])
        if pre.startswith('@media'):
            q = pre[6:].strip()
            nm = f'{media} and {q}' if media else q
            emit(n[2], parents, nm, out)
        elif pre.startswith(('@keyframes', '@font-face', '@supports', '@layer')):
            out.append((media, pre + '{' + raw(n[2]) + '}'))
        else:
            emit(n[2], resolve(parents, pre), media, out)

def raw(nodes):
    s = ''
    for n in nodes:
        if n[0] == 'decl': s += subst(n[1]) + ';'
        else: s += subst(n[1]) + '{' + raw(n[2]) + '}'
    return s

def compile_scss(src):
    nodes, _ = parse(strip_comments(src))
    out = []; emit(nodes, [], '', out)
    css, cur = [], None
    for media, rule in out:
        if media != cur:
            if cur: css.append('}')
            if media: css.append(f'@media {media}{{')
            cur = media
        css.append(rule)
    if cur: css.append('}')
    return '\n'.join(css) + '\n'

if __name__ == '__main__':
    src = open(sys.argv[1]).read()
    open(sys.argv[2], 'w').write('/* Compiled from scss/main.scss — edit the SCSS, then recompile */\n' + compile_scss(src))
