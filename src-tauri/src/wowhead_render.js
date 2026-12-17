(() => {
  if (window.top !== window || !/^https:\/\/(?:www\.)?wowhead\.com\//i.test(location.href)) return;
  const selectors = ['.news-post-content .markup','.news-post-content-body','.news-post-content-text','.news-post-content','.news-post-body','.news-post .markup','[itemprop="articleBody"]','.news-post-text','#news-post-content','.news-post .text','.news-post .markup-content','.news-post-body-content','#news-post-body','article .content'];
  let previous = '', stable = 0, attempts = 0;
  const timer = setInterval(() => {
    if (++attempts > 26) { clearInterval(timer); return; }
    if (document.readyState === 'loading') return;
    let best = null, length = 0;
    for (const selector of selectors) for (const node of document.querySelectorAll(selector)) {
      const copy = node.cloneNode(true);
      copy.querySelectorAll('script,style,iframe,form,button,nav,aside,.comments,.news-post-comments,[class*="advertisement"]').forEach(n => n.remove());
      const text = (copy.textContent || '').trim();
      if (text.length > length) { best = copy; length = text.length; }
    }
    if (!best || length < 180 || !best.querySelector('br,p,li,blockquote,table,div')) return;
    for (const img of best.querySelectorAll('img')) {
      const src = img.getAttribute('data-src') || img.getAttribute('data-original') || img.getAttribute('src');
      if (src) { try { img.setAttribute('src', new URL(src, location.href).href); } catch {} }
    }
    const html = best.innerHTML;
    if (html !== previous) { previous = html; stable = 0; return; }
    if (++stable < 3) return;
    const author = document.querySelector('.news-post-author a,.news-post-author,[rel="author"]')?.textContent?.trim() || '';
    const payload = JSON.stringify({html, author});
    const target = 'https://www.wowhead.com/__lotus_article_result?token=' + TOKEN + '&payload=' + encodeURIComponent(payload);
    if (target.length > 250000) { clearInterval(timer); return; }
    clearInterval(timer);
    location.replace(target);
  }, 500);
})();
