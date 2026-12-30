/* Human/Motives frame: the same header and footer around every project.
   Add one line at the end of a project's <body>:

   <script src="/frame.js" data-title="Leylines"></script>

   Options:  data-theme="dark"   for dark projects
             data-theme="tool"   takes --bg and --ink from the project itself
             data-get="https://humanmotives.gumroad.com/l/glyph"  data-get-label="Max for Live"   link to the shop, in the header
             data-footer="off"   for full-screen projects (© and Ko-fi move to the header) */
(() => {
  const script = document.currentScript;
  const site = new URL('.', script.src).href;
  const { title = document.title, theme = 'light', footer = 'on', get = '', getLabel = 'Full version' } = script.dataset;
  const home = site + 'index.html';
  const kofi = '<a href="https://ko-fi.com/chrisvanderlinden" target="_blank" rel="noopener"><b>Support on </b>Ko-fi</a>';
  const shop = get ? `<a class="get" href="${get}" target="_blank" rel="noopener">${getLabel}</a>` : '';
  const copy = `<span>© ${new Date().getFullYear()} Human/Motives</span>`;

  const font = document.createElement('style');
  font.textContent = `@font-face { font-family: "HM Archivo"; src: url("${site}fonts/archivo-latin.woff2") format("woff2"); font-weight: 100 900; font-display: swap; }`;
  document.head.append(font);

  const css = `
    :host { all: initial; display: block; flex: none; align-self: stretch; width: 100%; position: relative; z-index: 50; }
    .bar { --bg: #fff; --ink: #201E1D; --soft: #6B5A46;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 24px;
      box-sizing: border-box; min-height: 48px; padding: 10px clamp(16px, 4vw, 64px);
      background: var(--bg); color: var(--soft);
      font: 400 13px/1.4 "HM Archivo", system-ui, sans-serif; letter-spacing: .1em; text-transform: uppercase; }
    .dark { --bg: #201E1D; --ink: #F3EADA; --soft: #C4B49A; }
    .tool { --bg: inherit; --ink: inherit; --soft: var(--ink); }
    .group { display: flex; flex-wrap: wrap; gap: 6px 20px; align-items: center; }
    a { color: inherit; text-decoration: none; }
    a:hover { color: #E0762F; }
    a:focus-visible { outline: 2px solid #E0762F; outline-offset: 3px; }
    .get { color: var(--ink); font-weight: 700; border-bottom: 2px solid #E0762F; }
    .brand { font-weight: 800; color: var(--ink); }
    i { font-style: normal; color: #E0762F; }
    b { font-weight: inherit; white-space: pre; }
    footer.bar { margin-top: 32px; }
    @media (max-width: 560px) {
      header.bar { flex-wrap: nowrap; letter-spacing: .05em; gap: 12px; }
      header .group { gap: 14px; flex-wrap: nowrap; }
      header b, header .title { display: none; }
      header .group a { white-space: nowrap; }
      header .get ~ a:last-of-type { display: none; } /* room for the shop link */
    }`;

  // Let the bars run edge to edge, also when the project's body has padding or a margin.
  const page = getComputedStyle(document.body);
  const space = side => -(parseFloat(page['padding' + side]) || 0) + 'px';

  function bar(tag, html) {
    const host = document.createElement('div');
    host.attachShadow({ mode: 'open' }).innerHTML = `<style>${css}</style><${tag} class="bar ${theme}">${html}</${tag}>`;
    host.style.margin = tag === 'header'
      ? `${space('Top')} ${space('Right')} 0 ${space('Left')}` : `0 ${space('Right')} ${space('Bottom')} ${space('Left')}`;
    host.style.width = 'auto';
    return host;
  }
  document.body.prepend(bar('header', `
    <div class="group"><a class="brand" href="${home}">Human<i>/</i>Motives</a><span class="title"></span></div>
    <div class="group">${shop}<a href="${home}#projects"><b>All </b>projects</a>${footer === 'off' ? kofi + copy : kofi}</div>`));
  document.body.firstElementChild.shadowRoot.querySelector('.title').textContent = title;
  if (footer !== 'off') document.body.append(bar('footer', `${copy}<div class="group"><a href="${home}#music">Music</a><a href="${home}#projects"><b>All </b>projects</a><a href="${home}#tools">Tools</a>${kofi}</div>`));
})();
