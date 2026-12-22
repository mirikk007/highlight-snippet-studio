'use strict';
async function runChecks() {
  let passed = 0;
  function equal(a, b) {
    if (JSON.stringify(a) !== JSON.stringify(b))
      throw Error(JSON.stringify(a) + ' !== ' + JSON.stringify(b));
    passed++;
  }
  function fails(fn) {
    try {
      fn();
    } catch {
      passed++;
      return;
    }
    throw Error('Expected rejection');
  }
  const sample = '<script>alert(1)</script>\n\t&';
  equal(
    SnippetKit.tokens(sample, 'xml')
      .map((line) => line.map((t) => t.text).join(''))
      .join('\n'),
    sample.replace('\t', '  '),
  );
  equal(SnippetKit.tokens('const a=2', 'javascript')[0][0].color, 4);
  equal(SnippetKit.tokens('/*a\nb*/', 'css')[1][0].color, 6);
  for (const lang of ['sql', 'python', 'json', 'typescript'])
    equal(SnippetKit.tokens('123', lang).length, 1);
  fails(() => SnippetKit.tokens('', 'xml'));
  fails(() => SnippetKit.tokens('x'.repeat(141), 'xml'));
  equal(SnippetKit.draw(el('canvas'), { lang: 'sql', source: 'SELECT 1' }).width, 920);

  warn('PASS ' + passed);
}
runChecks().catch((e) => warn('FAIL ' + e.message));
