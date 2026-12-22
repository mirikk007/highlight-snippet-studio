# Snippet Studio · Карточки кода в PNG

Render Highlight.js syntax tokens as high-resolution PNG cards with themes and line numbers.

![Карточки кода в PNG](preview.png)

## Run offline

[Download ZIP](https://github.com/mirikk007/highlight-snippet-studio/archive/refs/heads/main.zip), extract all files and open **index.html** in a modern browser. The interface is in Russian and the included example is synthetic. No installation or API key is required.

## Как использовать

Укажите язык, подпись и палитру. При необходимости скройте нумерацию. Кнопка сохранит PNG в двойном разрешении.

Семь языков. До 60 строк и 140 символов в строке после замены табуляции двумя пробелами. Содержимое кода не выполняется.

## Developer notes

~~~js
SnippetKit.draw(document.createElement('canvas'), {source:'print(1)', lang:'python'})
~~~

The reusable API is **`SnippetKit.draw(canvas, options)`** in [extension.js](extension.js). Load the [vendor files](vendor/SOURCE.md) in the same order as [index.html](index.html), then load the extension. [app.js](app.js) contains a working example.

Open **index.html?test** to run [the checks](tests.js) in your browser. The page shows PASS and the assertion count or FAIL and the first mismatch.

## Attribution

Independent extension built on [highlightjs/highlight.js](https://github.com/highlightjs/highlight.js) 11.13.0. The first commit includes a local browser distribution with [provenance](vendor/SOURCE.md) and its [original license](vendor/LICENSE). The original additions are [MIT licensed](LICENSE).
