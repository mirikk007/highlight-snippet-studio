'use strict';
const SnippetKit = (() => {
  // background gradient, panel, text, keyword, literal, comment, title, number
  const themes = {
    night: [
      '#ac99ff',
      '#5c70f4',
      '#141833',
      '#ebecff',
      '#e6aaff',
      '#99e9bf',
      '#a6aed3',
      '#8acbff',
      '#ffbf86',
    ],
    day: [
      '#ffd29c',
      '#ef907c',
      '#fffdfa',
      '#332440',
      '#963584',
      '#127154',
      '#726676',
      '#2458a1',
      '#ae4422',
    ],
    forest: [
      '#7adeca',
      '#148873',
      '#092d31',
      '#f1fffa',
      '#ffae98',
      '#c1ef88',
      '#99c7c5',
      '#7ce3fc',
      '#ffd280',
    ],
  };
  function tokens(source, lang) {
    const clean = source.replace(/\r\n?/g, '\n').replace(/\t/g, '  ');
    const rows = clean.split('\n');
    if (rows.length > 60 || rows.some((s) => s.length > 140))
      throw Error('Максимум 60 строк по 140 символов');
    if (!clean.trim()) throw Error('Вставьте фрагмент кода');
    const tree = document.createElement('template');
    tree.innerHTML = Highlighter.highlight(clean, { language: lang }).value;
    const lines = [[]];
    function visit(node, color) {
      if (node.nodeType === 3) {
        node.data.split('\n').forEach((text, i) => {
          if (i) lines.push([]);
          if (text) lines.at(-1).push({ text, color });
        });
        return;
      }
      const name = node.className || '';
      if (/keyword|built_in|selector|tag|type/.test(name)) color = 4;
      else if (/string|regexp|symbol/.test(name)) color = 5;
      else if (/comment|quote/.test(name)) color = 6;
      else if (/title|attr|property|name/.test(name)) color = 7;
      else if (/number|literal/.test(name)) color = 8;
      node.childNodes.forEach((child) => visit(child, color));
    }
    visit(tree.content, 3);
    return lines;
  }
  function draw(canvas, { source, lang, title = '', numbers = true, theme = 'night' }) {
    const lines = tokens(source, lang),
      palette = themes[theme],
      ctx = canvas.getContext('2d');
    const font = '16px Consolas, monospace',
      left = numbers ? 100 : 62;
    ctx.font = font;
    const measure = (line) => line.reduce((n, t) => n + ctx.measureText(t.text).width, 0);
    const w = Math.ceil(Math.max(460, ...lines.map(measure).map((n) => n + left + 64))),
      h = 146 + lines.length * 25;
    if (w > 4000) throw Error('Слишком широкая строка');
    canvas.width = w * 2;
    canvas.height = h * 2;
    ctx.scale(2, 2);
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, palette[0]);
    bg.addColorStop(1, palette[1]);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = palette[2];
    ctx.beginPath();
    ctx.roundRect(34, 34, w - 68, h - 68, 14);
    ctx.fill();
    ['#ff766d', '#ffc454', '#46cd90'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(61 + i * 18, 62, 5.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.font = '600 14px system-ui';
    ctx.fillStyle = palette[3];
    ctx.textAlign = 'center';
    ctx.fillText(title || lang, w / 2, 67, w - 234);
    ctx.textAlign = 'left';
    ctx.font = font;
    lines.forEach((line, i) => {
      let x = left;
      const y = 104 + i * 25;
      if (numbers) {
        ctx.fillStyle = palette[6];
        ctx.fillText(String(i + 1).padStart(2, ' '), 58, y);
      }
      for (const t of line) {
        ctx.fillStyle = palette[t.color];
        ctx.fillText(t.text, x, y);
        x += ctx.measureText(t.text).width;
      }
    });
    return canvas;
  }
  return { tokens, draw };
})();
