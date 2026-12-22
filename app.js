'use strict';
const canvas = document.querySelector('canvas');
byId('source').value =
  '// Подборка недели\nconst items = [\n  { name: "Atlas", rating: 5 },\n  { name: "Flora", rating: 4 },\n];\n\nconst top = items\n  .filter(item => item.rating === 5)\n  .map(item => item.name);';
function render() {
  try {
    SnippetKit.draw(canvas, {
      source: byId('source').value,
      title: byId('title').value,
      lang: byId('lang').value,
      numbers: byId('numbers').checked,
      theme: byId('theme').value,
    });
    byId('size').textContent = canvas.width + ' × ' + canvas.height + ' px';
    byId('save').disabled = false;
    canvas.style.display = 'block';
    warn('');
  } catch (e) {
    byId('size').textContent = '';
    warn(e.message);
    byId('save').disabled = true;
    canvas.style.display = 'none';
  }
}
document.querySelector('section').oninput = render;
byId('save').onclick = () =>
  canvas.toBlob((blob) =>
    blob ? download(blob, 'snippet.png') : warn('Не удалось сохранить PNG'),
  );
render();
