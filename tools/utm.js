// Campaign tags (utm_...) travel along in the links, up to Gumroad. No cookies, nothing is stored.
// A visitor without tags counts as coming from this page.
(() => {
  const tool = document.currentScript.dataset.tool;
  const tags = [...new URLSearchParams(location.search)].filter(([k]) => /^utm_(source|medium|campaign|content|term)$/.test(k));
  document.querySelectorAll('a[href]').forEach(a => {
    const url = new URL(a.href), shop = url.hostname === 'humanmotives.gumroad.com';
    if (!shop && url.origin !== location.origin) return;
    const add = tags.length ? tags : shop ? [['utm_source', 'humanmotives'], ['utm_medium', 'website'], ['utm_campaign', tool]] : [];
    add.forEach(([k, v]) => url.searchParams.set(k, v));
    a.href = url;
  });
})();
