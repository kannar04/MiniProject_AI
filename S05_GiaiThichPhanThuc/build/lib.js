// Helpers dung bao cao (docx-js)
const d = require('docx');
const {
  Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle,
  ShadingType, VerticalAlign, TabStopType, HeadingLevel, ImageRun,
  Math: OMath, MathRun, MathFraction, MathSubScript, MathSuperScript, MathSum, MathRoundBrackets,
  MathSquareBrackets, MathFunction, MathLimitLower,
} = d;

const FONT = 'Times New Roman';
const BODY = 26;          // 13 pt
const TBL = 22;           // 11 pt trong bang
const TEXT_W = 9071;      // A4 11906 - trai 1701 - phai 1134

// Markup nho: **dam**, *nghieng*, ==to vang==, _{chi so duoi}, ^{chi so tren}
function runs(src, base = {}) {
  const out = [];
  let b = false, it = false, hl = false, buf = '';
  const push = (text, extra = {}) => {
    if (!text) return;
    out.push(new TextRun({
      text, font: FONT, size: base.size || BODY, bold: b || base.bold, italics: it || base.italics,
      highlight: hl ? 'yellow' : undefined, ...extra,
    }));
  };
  let i = 0;
  while (i < src.length) {
    if (src.startsWith('**', i)) { push(buf); buf = ''; b = !b; i += 2; continue; }
    if (src.startsWith('==', i)) { push(buf); buf = ''; hl = !hl; i += 2; continue; }
    if (src.startsWith('_{', i) || src.startsWith('^{', i)) {
      push(buf); buf = '';
      const j = src.indexOf('}', i);
      const t = src.slice(i + 2, j);
      push(t, src[i] === '_' ? { subScript: true } : { superScript: true });
      i = j + 1; continue;
    }
    if (src[i] === '\\' && i + 1 < src.length) { buf += src[i + 1]; i += 2; continue; }
    if (src[i] === '*') { push(buf); buf = ''; it = !it; i += 1; continue; }
    buf += src[i]; i += 1;
  }
  push(buf);
  return out;
}

function P(src, opt = {}) {
  return new Paragraph({
    alignment: opt.align || AlignmentType.JUSTIFIED,
    spacing: { before: opt.before || 0, after: opt.after === undefined ? 100 : opt.after, line: opt.line || 276 },
    indent: opt.indent,
    keepNext: opt.keepNext,
    children: runs(src, opt.run || {}),
  });
}

// Danh sach gach dau dong (numbering 'bul')
function B(src, level = 0) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    numbering: { reference: 'bul', level },
    spacing: { after: 60, line: 276 },
    children: runs(src),
  });
}
function N(src, ref = 'num') {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    numbering: { reference: ref, level: 0 },
    spacing: { after: 60, line: 276 },
    children: runs(src),
  });
}

const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: t })] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: t })] });
const H3 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: t })] });

function caption(src) {
  return new Paragraph({
    alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 60 },
    children: runs(src, { size: 24, bold: true }),
  });
}
function source(src) {
  return new Paragraph({
    alignment: AlignmentType.LEFT, spacing: { before: 40, after: 140 },
    children: runs(src, { size: 22, italics: true }),
  });
}

const border = { style: BorderStyle.SINGLE, size: 4, color: '808080' };
const borders = { top: border, bottom: border, left: border, right: border };

function cell(src, w, o = {}) {
  const items = Array.isArray(src) ? src : [src];
  return new TableCell({
    width: { size: w, type: WidthType.DXA },
    borders,
    verticalAlign: VerticalAlign.CENTER,
    shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined,
    margins: { top: 40, bottom: 40, left: 80, right: 80 },
    columnSpan: o.span,
    children: items.map((s) => new Paragraph({
      alignment: o.align || AlignmentType.LEFT,
      spacing: { before: 0, after: 0, line: 260 },
      keepNext: o.keepNext,
      children: runs(s, { size: o.size || TBL, bold: o.bold }),
    })),
  });
}

// headers: mang chuoi; rows: mang mang chuoi; widths: DXA; align: mang canh le tung cot
function table(headers, rows, widths, o = {}) {
  const total = widths.reduce((a, b) => a + b, 0);
  const al = o.align || widths.map(() => AlignmentType.LEFT);
  const hdr = new TableRow({
    tableHeader: true, cantSplit: true,
    children: headers.map((h, k) => cell(h, widths[k], { fill: 'E7E6E6', bold: true, align: AlignmentType.CENTER, size: o.size, keepNext: true })),
  });
  const body = rows.map((r, ri) => new TableRow({
    cantSplit: true,
    children: r.map((c, k) => cell(c, widths[k], {
      align: al[k], size: o.size, fill: (o.fills && o.fills[ri]) || undefined,
      keepNext: o.keepTogether && ri < rows.length - 1,
    })),
  }));
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: widths,
    alignment: AlignmentType.CENTER,
    rows: [hdr, ...body],
  });
}

// ---- Toan hoc (OMML) ----
const mr = (t) => new MathRun(t);
const up = (t) => new MathRun({ text: t, style: 'plain' });
const frac = (n, dd) => new MathFraction({ numerator: n, denominator: dd });
const sub = (base, s) => new MathSubScript({ children: base, subScript: s });
const sup = (base, s) => new MathSuperScript({ children: base, superScript: s });
const sum = (ch, s, t) => new MathSum({ children: ch, subScript: s, superScript: t });
const rb = (ch) => new MathRoundBrackets({ children: ch });
const sb = (ch) => new MathSquareBrackets({ children: ch });
const fn = (name, ch) => new MathFunction({ name, children: ch });
const limlow = (base, lim) => new MathLimitLower({ children: base, limit: lim });

// Phuong trinh trung tam, so thu tu can phai
function EQ(children, no) {
  return new Paragraph({
    tabStops: [{ type: TabStopType.CENTER, position: Math.round(TEXT_W / 2) }, { type: TabStopType.RIGHT, position: TEXT_W }],
    spacing: { before: 80, after: 100, line: 276 },
    keepNext: false,
    children: [new TextRun({ text: '\t', font: FONT, size: BODY }), new OMath({ children }),
      new TextRun({ text: no ? `\t(${no})` : '', font: FONT, size: BODY })],
  });
}

function image(data, w, h) {
  return new Paragraph({
    alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 40 },
    children: [new ImageRun({ type: 'png', data, transformation: { width: w, height: h } })],
  });
}

function code(lines) {
  return lines.map((l) => new Paragraph({
    spacing: { before: 0, after: 0, line: 240 },
    children: [new TextRun({ text: l.length ? l : ' ', font: 'Consolas', size: 17 })],
  }));
}

module.exports = {
  d, FONT, BODY, TBL, TEXT_W, runs, P, B, N, H1, H2, H3, caption, source, table, cell,
  mr, up, frac, sub, sup, sum, rb, sb, fn, limlow, EQ, image, code,
};
