/* InCost: after a click on any "Download" button (a[data-dl]) show 3 short steps to start the app.
   Why: 7 of 10 people who downloaded never started InCost (Nov 2026). The usual trap: double-clicking
   InCost.exe inside the ZIP — Windows then copies only the .exe, without resources.neu, and nothing starts.
   The download itself is not blocked or delayed. Phones are skipped (the site offers an email link there).
   Language: the one chosen on the site (localStorage "incost-lang"), else the page's own (home/features, where it may follow the country), else the browser's, else English. */
(function () {
  var T = {
    en: { h: 'Almost there — 3 steps to start InCost', s1: 'Open the downloaded <b>InCost-win.zip</b> and click <b>Extract all</b>.', s1n: 'Don’t start InCost.exe from inside the ZIP — it won’t open there.', s2: 'Open the extracted <b>InCost</b> folder and run <b>InCost.exe</b>.', s3: 'If Windows shows a blue window “Windows protected your PC”: <b>More info</b> → <b>Run anyway</b>.', s3n: 'InCost is new and not code-signed yet. No installer, no admin rights.', dl: 'Can’t find the file? Press <b>Ctrl+J</b> to open your downloads.', ok: 'Got it', x: 'Extract all', more: 'More info', run: 'Run anyway' },
    uk: { h: 'Майже готово — 3 кроки, щоб запустити InCost', s1: 'Відкрийте завантажений <b>InCost-win.zip</b> і натисніть <b>Видобути все</b>.', s1n: 'Не запускайте InCost.exe прямо з ZIP — так програма не відкриється.', s2: 'Відкрийте видобуту папку <b>InCost</b> і запустіть <b>InCost.exe</b>.', s3: 'Якщо Windows покаже синє вікно «Windows захистив ваш ПК»: <b>Докладніше</b> → <b>Усе одно запустити</b>.', s3n: 'InCost нова програма й поки без цифрового підпису. Без інсталятора й прав адміністратора.', dl: 'Не бачите файл? Натисніть <b>Ctrl+J</b> — відкриються завантаження.', ok: 'Зрозуміло', x: 'Видобути все', more: 'Докладніше', run: 'Усе одно запустити' },
    de: { h: 'Fast geschafft — 3 Schritte, um InCost zu starten', s1: 'Öffnen Sie die heruntergeladene <b>InCost-win.zip</b> und klicken Sie auf <b>Alle extrahieren</b>.', s1n: 'Starten Sie InCost.exe nicht direkt aus der ZIP — dort öffnet es sich nicht.', s2: 'Öffnen Sie den entpackten Ordner <b>InCost</b> und starten Sie <b>InCost.exe</b>.', s3: 'Zeigt Windows ein blaues Fenster „Windows hat Ihren PC geschützt“: <b>Weitere Informationen</b> → <b>Trotzdem ausführen</b>.', s3n: 'InCost ist neu und noch nicht code-signiert. Kein Installer, keine Administratorrechte.', dl: 'Datei nicht gefunden? Drücken Sie <b>Strg+J</b> für Ihre Downloads.', ok: 'Verstanden', x: 'Alle extrahieren', more: 'Weitere Informationen', run: 'Trotzdem ausführen' },
    es: { h: 'Casi listo — 3 pasos para iniciar InCost', s1: 'Abre el archivo descargado <b>InCost-win.zip</b> y haz clic en <b>Extraer todo</b>.', s1n: 'No ejecutes InCost.exe desde dentro del ZIP: ahí no se abre.', s2: 'Abre la carpeta extraída <b>InCost</b> y ejecuta <b>InCost.exe</b>.', s3: 'Si Windows muestra una ventana azul «Windows protegió su PC»: <b>Más información</b> → <b>Ejecutar de todas formas</b>.', s3n: 'InCost es nuevo y aún no tiene firma de código. Sin instalador ni permisos de administrador.', dl: '¿No encuentras el archivo? Pulsa <b>Ctrl+J</b> para ver tus descargas.', ok: 'Entendido', x: 'Extraer todo', more: 'Más información', run: 'Ejecutar de todas formas' },
    pl: { h: 'Prawie gotowe — 3 kroki, aby uruchomić InCost', s1: 'Otwórz pobrany plik <b>InCost-win.zip</b> i kliknij <b>Wyodrębnij wszystkie</b>.', s1n: 'Nie uruchamiaj InCost.exe bezpośrednio z ZIP — tam się nie otworzy.', s2: 'Otwórz wyodrębniony folder <b>InCost</b> i uruchom <b>InCost.exe</b>.', s3: 'Jeśli Windows pokaże niebieskie okno „Windows ochronił ten komputer”: <b>Więcej informacji</b> → <b>Uruchom mimo to</b>.', s3n: 'InCost to nowy program i nie ma jeszcze podpisu kodu. Bez instalatora i uprawnień administratora.', dl: 'Nie widzisz pliku? Naciśnij <b>Ctrl+J</b>, aby otworzyć pobrane.', ok: 'Rozumiem', x: 'Wyodrębnij wszystkie', more: 'Więcej informacji', run: 'Uruchom mimo to' }
  };
  function lang() {
    var l = '';
    try { l = localStorage.getItem('incost-lang') || '' } catch (e) { }
    // pages with a language switch (home, features) may pick the language by the visitor's country without saving it — follow the page
    if (!T[l] && document.getElementById('lang')) l = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    if (!T[l]) l = ((navigator.language || '') + '').slice(0, 2).toLowerCase();
    return T[l] ? l : 'en';
  }
  function mobile() { var u = navigator.userAgent || ''; return /Android|iPhone|iPod|Mobile|Windows Phone|iPad/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  var css = '#dlh{position:fixed;inset:0;z-index:9999;background:rgba(10,18,30,.55);display:flex;align-items:center;justify-content:center;padding:16px;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}' +
    '#dlh .c{background:#fff;color:#111418;border-radius:16px;max-width:560px;width:100%;max-height:92vh;overflow:auto;padding:22px 22px 18px;box-shadow:0 20px 60px rgba(0,0,0,.3)}' +
    '#dlh h2{font-size:20px;line-height:1.3;margin:0 34px 14px 0}#dlh .x0{position:absolute;right:0;top:0}' +
    '#dlh ol{list-style:none;margin:0;padding:0}#dlh li{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-top:1px solid #eef1f5}' +
    '#dlh .n{flex:0 0 28px;height:28px;border-radius:50%;background:#1F5FBF;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center}' +
    '#dlh .t p{margin:0}#dlh .t small{display:block;color:#5b6472;margin-top:2px}#dlh .pic{margin-top:8px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:13px}' +
    '#dlh .pill{border:1px solid #cfd6e0;border-radius:6px;padding:3px 9px;background:#f5f7fa}#dlh .pill.hi{border-color:#1F5FBF;background:#e8f0fc;font-weight:700}' +
    '#dlh .blue{background:#1F5FBF;color:#fff;border-radius:6px;padding:6px 10px}#dlh .blue u{margin-right:8px}#dlh .blue b{background:#fff;color:#1F5FBF;border-radius:3px;padding:1px 8px}' +
    '#dlh .f{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap;color:#5b6472;font-size:13px}' +
    '#dlh button.ok{background:#1F5FBF;color:#fff;border:0;border-radius:10px;padding:10px 20px;font:inherit;font-weight:700;cursor:pointer}' +
    '#dlh button.cl{position:absolute;right:10px;top:8px;background:none;border:0;font-size:24px;line-height:1;color:#5b6472;cursor:pointer;padding:4px 8px}#dlh .c{position:relative}';
  function show() {
    if (document.getElementById('dlh')) return;
    var t = T[lang()];
    if (!document.getElementById('dlh-css')) { var st = document.createElement('style'); st.id = 'dlh-css'; st.textContent = css; document.head.appendChild(st) }
    var d = document.createElement('div'); d.id = 'dlh'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'dlh-h');
    d.innerHTML = '<div class="c"><button class="cl" aria-label="Close" data-dlh-close>×</button><h2 id="dlh-h">' + t.h + '</h2><ol>' +
      '<li><span class="n">1</span><div class="t"><p>' + t.s1 + '</p><small>' + t.s1n + '</small><div class="pic"><span class="pill">📦 InCost-win.zip</span>→<span class="pill hi">' + esc(t.x) + '</span></div></div></li>' +
      '<li><span class="n">2</span><div class="t"><p>' + t.s2 + '</p><div class="pic"><span class="pill">📁 InCost</span>→<span class="pill hi">InCost.exe</span></div></div></li>' +
      '<li><span class="n">3</span><div class="t"><p>' + t.s3 + '</p><small>' + t.s3n + '</small><div class="pic"><span class="blue"><u>' + esc(t.more) + '</u> → <b>' + esc(t.run) + '</b></span></div></div></li>' +
      '</ol><div class="f"><span>' + t.dl + '</span><button class="ok" data-dlh-close>' + esc(t.ok) + '</button></div></div>';
    function close() { d.remove(); document.removeEventListener('keydown', key) }
    function key(e) { if (e.key === 'Escape') close() }
    d.addEventListener('click', function (e) { if (e.target === d || (e.target.closest && e.target.closest('[data-dlh-close]'))) close() });
    document.addEventListener('keydown', key);
    document.body.appendChild(d);
    var b = d.querySelector('button.ok'); if (b) b.focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-dl]');
    if (!a || mobile()) return;
    setTimeout(show, 400); // the download starts first; the steps appear right after
  });
  window.incostDlHelp = show; // for checks
})();
