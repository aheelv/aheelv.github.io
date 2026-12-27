/* aheelv 用户站统一返回按钮：返回 aheelv 首页 */
(function () {
  'use strict';
  if (window.__ahBackHomeLoaded) return;
  window.__ahBackHomeLoaded = true;

  function scriptSrc() {
    if (document.currentScript && document.currentScript.src) return document.currentScript.src;
    var ss = document.querySelectorAll('script[src*="assets/js/back-home.js"]');
    return ss.length ? ss[ss.length - 1].src : '';
  }
  var me = scriptSrc();
  if (!me) return;
  var root = me.replace(/assets\/js\/back-home\.js(?:\?.*)?$/i, '');
  if (root.slice(-1) !== '/') root += '/';

  function isHome() {
    var rootPath = root.replace(/^[a-z][a-z0-9+.-]*:\/\/[^\/]+/i, '');
    if (rootPath.slice(-1) !== '/') rootPath += '/';
    var path = location.pathname;
    if (path === rootPath || path === rootPath + 'index.html' || path === rootPath + 'index.htm') return true;
    return /^\/(?:index\.html?)?$/.test(path);
  }
  if (isHome()) return;

  function inject() {
    if (document.getElementById('ah-back-home')) return;
    if (!document.getElementById('ah-back-home-style')) {
      var style = document.createElement('style');
      style.id = 'ah-back-home-style';
      style.textContent = '#ah-back-home{position:fixed;left:18px;bottom:18px;z-index:2147483000;display:inline-flex;align-items:center;gap:5px;padding:9px 15px;border-radius:999px;background:#17395c;color:#fff !important;font:700 13.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:.2px;text-decoration:none !important;border:1px solid rgba(255,255,255,.45);box-shadow:0 4px 16px rgba(15,36,64,.35);cursor:pointer;transition:background .15s,transform .15s;opacity:.96}#ah-back-home:hover{background:#0f2440;opacity:1;transform:translateY(-1px)}#ah-back-home:focus-visible{outline:3px solid #7fb3f0;outline-offset:2px}@media(max-width:600px){#ah-back-home{left:10px;bottom:10px;padding:8px 12px;font-size:12.5px}}@media print{#ah-back-home{display:none}}';
      (document.head || document.documentElement).appendChild(style);
    }
    var a = document.createElement('a');
    a.id = 'ah-back-home';
    a.className = 'ah-back-home';
    a.href = root;
    a.textContent = '← 返回首页';
    a.title = '返回：aheelv 首页';
    a.setAttribute('aria-label', '返回：aheelv 首页');
    a.setAttribute('data-target', root);
    document.body.appendChild(a);
  }
  if (document.body) inject();
  else document.addEventListener('DOMContentLoaded', inject);
})();
