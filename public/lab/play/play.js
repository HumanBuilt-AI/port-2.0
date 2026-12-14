/* HumanBuiltAI Lab playground
   Loads one experiment from /lab/pieces/<slug>.html, splits it into HTML, CSS and JS,
   and rebuilds the live preview a moment after you stop typing. */
(function () {
  'use strict';

  var params = new URLSearchParams(location.search);
  var slug = (params.get('p') || '').replace(/[^a-z0-9-]/gi, '');
  var STORE = 'hb-lab:' + slug;

  var $ = function (id) { return document.getElementById(id); };
  var preview = $('pg-preview');
  var consoleEl = $('pg-console');
  var original = { head: '', html: '', css: '', js: '', module: false };
  var meta = { title: slug, tags: [], description: '' };
  var editors = {};
  var active = 'html';

  /* ---------- helpers ---------- */
  function store(get, value) {
    try {
      if (get) return JSON.parse(localStorage.getItem(STORE) || 'null');
      if (value === null) localStorage.removeItem(STORE); else localStorage.setItem(STORE, JSON.stringify(value));
    } catch (e) { return null; }
  }

  // Remove the shared leading indentation so the code reads cleanly in the editor
  function dedent(text) {
    var lines = text.replace(/\t/g, '  ').replace(/^\n+|\s+$/g, '').split('\n');
    var min = Infinity;
    lines.forEach(function (l) { if (l.trim()) min = Math.min(min, l.match(/^ */)[0].length); });
    if (!isFinite(min)) min = 0;
    return lines.map(function (l) { return l.slice(min); }).join('\n') + '\n';
  }

  // Split a piece file into its parts
  function parsePiece(src) {
    var headMatch = src.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
    var head = headMatch ? headMatch[1] : '';
    var css = (head.match(/<style[^>]*>([\s\S]*?)<\/style>/i) || [, ''])[1];
    var extra = head
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<meta[^>]*>|<title>[\s\S]*?<\/title>/gi, '')
      .trim();
    var body = (src.match(/<body[^>]*>([\s\S]*?)<\/body>/i) || [, ''])[1];
    var js = '', isModule = false;
    body = body.replace(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi, function (_, attrs, code) {
      if (/type\s*=\s*["']?module/i.test(attrs)) isModule = true;   // keep ES module scripts (import ...) working
      js += code; return '';
    });
    return { head: extra, html: dedent(body), css: dedent(css), js: dedent(js), module: isModule };
  }

  function current() {
    return { html: editors.html.getValue(), css: editors.css.getValue(), js: editors.js.getValue() };
  }

  // Build a complete HTML document from the panes
  function buildDoc(code, withConsole) {
    var bridge = withConsole
      ? '<script>(function(){function send(t,a){try{parent.postMessage({hbLab:1,type:t,msg:Array.prototype.map.call(a,function(x){try{return typeof x==="object"?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(" ")},"*")}catch(e){}}' +
        'var l=console.log,w=console.warn,e=console.error;console.log=function(){send("log",arguments);l.apply(console,arguments)};console.warn=function(){send("warn",arguments);w.apply(console,arguments)};console.error=function(){send("err",arguments);e.apply(console,arguments)};' +
        'window.addEventListener("error",function(ev){send("err",[ev.message+(ev.lineno?" (line "+ev.lineno+")":"")])})})();</' + 'script>\n'
      : '';
    return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' +
      meta.title.replace(/</g, '&lt;') + '</title>\n' + bridge + (original.head ? original.head + '\n' : '') +
      '<style>\n' + code.css + '</style>\n</head>\n<body>\n' + code.html + (original.module ? '<script type="module">\n' : '<script>\n') + code.js + '</' + 'script>\n</body>\n</html>\n';
  }

  /* ---------- preview ---------- */
  var timer = null;
  function run() {
    consoleEl.innerHTML = '';
    preview.srcdoc = buildDoc(current(), true);
  }
  function scheduleRun() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      run();
      var code = current();
      var changed = code.html !== original.html || code.css !== original.css || code.js !== original.js;
      $('pg-edited').hidden = !changed;
      store(false, changed ? code : null);
    }, 450);
  }
  window.addEventListener('message', function (ev) {
    if (ev.source !== preview.contentWindow || !ev.data || !ev.data.hbLab) return;
    var line = document.createElement('div');
    if (ev.data.type === 'err') line.className = 'err';
    line.textContent = (ev.data.type === 'err' ? 'Error: ' : ev.data.type === 'warn' ? 'Warning: ' : '› ') + ev.data.msg;
    consoleEl.appendChild(line);
    while (consoleEl.children.length > 40) consoleEl.removeChild(consoleEl.firstChild);
    consoleEl.scrollTop = consoleEl.scrollHeight;
  });

  /* ---------- editors ---------- */
  var modes = { html: 'htmlmixed', css: 'css', js: 'javascript' };
  document.querySelectorAll('.pg-editor').forEach(function (el) {
    var pane = el.getAttribute('data-pane');
    editors[pane] = CodeMirror(el, {
      mode: modes[pane], theme: 'hb', lineNumbers: true, lineWrapping: true, tabSize: 2, indentUnit: 2,
      foldGutter: true, gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter'],
      autoCloseBrackets: true, autoCloseTags: pane === 'html', matchBrackets: true, styleActiveLine: true,
      extraKeys: { 'Cmd-Enter': run, 'Ctrl-Enter': run }
    });
    editors[pane].on('change', scheduleRun);
  });

  function showPane(pane) {
    active = pane;
    document.querySelectorAll('.pg-tab').forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-pane') === pane)); });
    document.querySelectorAll('.pg-editor').forEach(function (el) { el.hidden = el.getAttribute('data-pane') !== pane; });
    editors[pane].refresh();
  }
  document.querySelectorAll('.pg-tab').forEach(function (t) {
    t.addEventListener('click', function () { showPane(t.getAttribute('data-pane')); });
  });

  /* ---------- toolbar ---------- */
  $('pg-reset').addEventListener('click', function () {
    if (!confirm('Go back to the original code? Your edits to this piece will be lost.')) return;
    ['html', 'css', 'js'].forEach(function (k) { editors[k].setValue(original[k]); });
    store(false, null); $('pg-edited').hidden = true; run();
  });

  $('pg-copy').addEventListener('click', function () {
    var btn = this, text = editors[active].getValue();
    var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1400); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
  });

  $('pg-download').addEventListener('click', function () {
    var blob = new Blob([buildDoc(current(), false)], { type: 'text/html' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = (slug || 'lab-piece') + '.html';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  });

  $('pg-rerun').addEventListener('click', run);
  $('pg-full').addEventListener('click', function () {
    var f = $('pg-frame');
    if (f.requestFullscreen) f.requestFullscreen(); else if (f.webkitRequestFullscreen) f.webkitRequestFullscreen();
  });

  /* ---------- resizable split ---------- */
  var main = $('pg-main'), split = $('pg-split');
  function setSplit(pct) {
    pct = Math.max(22, Math.min(78, pct));
    main.style.setProperty('--split', pct + '%');
    try { localStorage.setItem('hb-lab-split', String(pct)); } catch (e) {}
    editors[active] && editors[active].refresh();
  }
  try { var saved = parseFloat(localStorage.getItem('hb-lab-split')); if (saved) main.style.setProperty('--split', saved + '%'); } catch (e) {}
  split.addEventListener('pointerdown', function (e) {
    split.setPointerCapture(e.pointerId); document.body.classList.add('pg-dragging');
    var move = function (ev) { var r = main.getBoundingClientRect(); setSplit((ev.clientX - r.left) / r.width * 100); };
    var up = function () { document.body.classList.remove('pg-dragging'); split.removeEventListener('pointermove', move); split.removeEventListener('pointerup', up); };
    split.addEventListener('pointermove', move); split.addEventListener('pointerup', up);
  });
  split.addEventListener('keydown', function (e) {
    var cur = parseFloat(getComputedStyle(main).getPropertyValue('--split')) || 46;
    if (e.key === 'ArrowLeft') { setSplit(cur - 3); e.preventDefault(); }
    if (e.key === 'ArrowRight') { setSplit(cur + 3); e.preventDefault(); }
  });

  /* ---------- load the piece ---------- */
  function fail(msg) { $('pg-title').textContent = msg; }
  if (!slug) { fail('No experiment chosen'); return; }
  Promise.all([
    fetch('/lab/pieces/index.json').then(function (r) { return r.text(); }).then(function (t) { return JSON.parse(t.replace(/^\s*\/\/.*$/gm, '').replace(/,(\s*[\]}])/g, '$1')); }).catch(function () { return []; }),
    fetch('/lab/pieces/' + slug + '.html').then(function (r) { if (!r.ok) throw new Error(); return r.text(); })
  ]).then(function (res) {
    var found = res[0].filter(function (p) { return p.slug === slug; })[0];
    if (found) meta = found;
    document.title = meta.title + ' · Lab playground · Scott Galetto';
    $('pg-title').textContent = meta.title;
    $('pg-tags').textContent = (meta.tags || []).join(' · ');
    original = parsePiece(res[1]);
    var saved = store(true);
    ['html', 'css', 'js'].forEach(function (k) { editors[k].setValue(saved && typeof saved[k] === 'string' ? saved[k] : original[k]); editors[k].clearHistory(); });
    $('pg-edited').hidden = !saved;
    clearTimeout(timer); run();
  }).catch(function () { fail('That experiment couldn’t be found'); });
})();
