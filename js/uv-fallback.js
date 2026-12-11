/* 不蒜子（busuanzi.ibruce.info）接口异常时的兜底显示
   正常：拿到有效数字 → 正常显示
   异常：6 秒内拿不到有效数字 → 站点计数改写为提示文案，文章阅读数隐藏
   说明：脚本加载后先隐藏计数器，避免“0”闪一下再变成提示 */
(function () {
  var STEP = 250;
  var LIMIT = 6000;
  var waited = 0;
  var siteBox = document.getElementById('busuanzi_container_site_uv');
  var pageBox = document.getElementById('busuanzi_container_page_pv');

  function valueOf(id) {
    var el = document.getElementById(id);
    return el ? (el.textContent || '').trim() : null;
  }

  // null 表示页面没有这个计数器；true 表示已拿到有效数字
  function ready(id) {
    var v = valueOf(id);
    if (v === null) return true;
    return /^\d+$/.test(v) && v !== '0';
  }

  if (!siteBox && !pageBox) return;

  // 先藏起来，避免 0 的闪烁
  if (siteBox) siteBox.style.visibility = 'hidden';
  if (pageBox) pageBox.style.visibility = 'hidden';

  var timer = setInterval(function () {
    var siteOk = ready('busuanzi_value_site_uv');
    var pageOk = ready('busuanzi_value_page_pv');

    if (siteBox && siteOk) siteBox.style.visibility = 'visible';
    if (pageBox && pageOk) pageBox.style.visibility = 'visible';

    if (siteOk && pageOk) {
      clearInterval(timer);
      return;
    }

    waited += STEP;
    if (waited < LIMIT) return;

    clearInterval(timer);

    if (siteBox && !ready('busuanzi_value_site_uv')) {
      siteBox.innerHTML =
        '<span style="color:#9aa0a6" title="不蒜子统计服务响应异常，恢复后自动显示">' +
        '访客统计暂不可用（不蒜子服务异常）</span>';
      siteBox.style.visibility = 'visible';
    }

    // 文章页的“阅读数”异常时直接隐藏，不打扰阅读
    if (pageBox && !ready('busuanzi_value_page_pv')) {
      pageBox.style.display = 'none';
    }
  }, STEP);
})();