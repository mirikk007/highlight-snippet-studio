import core from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript'; core.registerLanguage('javascript',javascript);
import typescript from 'highlight.js/lib/languages/typescript'; core.registerLanguage('typescript',typescript);
import python from 'highlight.js/lib/languages/python'; core.registerLanguage('python',python);
import xml from 'highlight.js/lib/languages/xml'; core.registerLanguage('xml',xml);
import css from 'highlight.js/lib/languages/css'; core.registerLanguage('css',css);
import json from 'highlight.js/lib/languages/json'; core.registerLanguage('json',json);
import sql from 'highlight.js/lib/languages/sql'; core.registerLanguage('sql',sql);
export const highlight=core.highlight;
