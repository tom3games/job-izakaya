// 言語ボタン（2026-12-02）: 地球アイコン＋今の言語（JA/EN/KO）＋▾。押すと「日本語 / English / 한국어」の一覧が開いて選ぶ。
// 外を押すと閉じ、その1回は下のボタンに通さない。使い方: const lm = LangMenu(btn, { langs, get, set }); 言語が変わったら lm.refresh()
window.LangMenu = function (btn, o) {
  var NAMES = { ja: '日本語', en: 'English', ko: '한국어' }, CODE = { ja: 'JA', en: 'EN', ko: '한국' }
  if (!document.getElementById('langMenuCss')) {
    var st = document.createElement('style'); st.id = 'langMenuCss'
    st.textContent = '[data-lm]{display:inline-flex;align-items:center;justify-content:center}[data-lm][hidden]{display:none!important}[data-lm]::after{content:"";margin-left:5px;border:4px solid transparent;border-top:5px solid currentColor;border-bottom:0;opacity:.8}' +
      '#langMenu{position:fixed;z-index:99999;display:flex;flex-direction:column;min-width:132px;background:rgba(18,18,24,.97);border:1px solid rgba(255,255,255,.28);border-radius:8px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.5)}#langMenu[hidden]{display:none}' +
      '#langMenu button{height:44px;padding:0 16px;text-align:left;font-weight:700;font-size:15px;line-height:44px;color:#fff;background:none;border:0;border-radius:0;box-shadow:none;margin:0;min-width:0;font-family:"Gothic A1","Apple SD Gothic Neo","Malgun Gothic","Hiragino Sans","Yu Gothic",sans-serif;letter-spacing:0;text-transform:none;cursor:pointer}' +
      '#langMenu button+button{border-top:1px solid rgba(255,255,255,.12)}#langMenu button[aria-checked="true"]{color:#ffd23f;background:rgba(255,255,255,.1)}#langMenu button[aria-checked="true"]::before{content:"";display:inline-block;width:6px;height:6px;margin:0 10px 2px -6px;border-radius:50%;background:#ffd23f}'
    document.head.appendChild(st)
  }
  var menu = document.getElementById('langMenu')
  if (!menu) { menu = document.createElement('div'); menu.id = 'langMenu'; menu.setAttribute('role', 'menu'); menu.hidden = true; document.body.appendChild(menu) }
  menu.innerHTML = ''
  o.langs.forEach(function (l) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitemradio'); b.dataset.l = l; b.textContent = NAMES[l]; menu.appendChild(b) })
  btn.setAttribute('data-lm', ''); btn.setAttribute('aria-haspopup', 'true'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Language')
  var swallowUntil = 0
  function refresh() {
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:16px;height:16px;margin-right:4px;fill:none;stroke:currentColor;stroke-width:2;flex:none"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>' + CODE[o.get()]
    ;[].forEach.call(menu.querySelectorAll('[data-l]'), function (b) { b.setAttribute('aria-checked', String(b.dataset.l === o.get())) })
  }
  function open(v) {
    if (v) {
      menu.hidden = false; var r = btn.getBoundingClientRect(), h = menu.offsetHeight
      menu.style.right = Math.max(8, innerWidth - r.right) + 'px'; menu.style.left = 'auto'
      if (r.bottom + 4 + h > innerHeight - 4) { menu.style.top = 'auto'; menu.style.bottom = (innerHeight - r.top + 4) + 'px' } else { menu.style.bottom = 'auto'; menu.style.top = (r.bottom + 4) + 'px' }
    } else menu.hidden = true
    btn.setAttribute('aria-expanded', String(v))
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); if (menu.hidden) refresh(); open(menu.hidden) })
  menu.addEventListener('click', function (e) { var b = e.target.closest('[data-l]'); if (!b) return; e.stopPropagation(); open(false); o.set(b.dataset.l); refresh() })
  ;['pointerdown', 'touchstart', 'mousedown', 'click'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      if (!menu.hidden && !(e.target.closest && e.target.closest('#langMenu')) && !(btn.contains(e.target))) { open(false); swallowUntil = Date.now() + 700; e.preventDefault(); e.stopPropagation(); return }
      if (Date.now() < swallowUntil && !(btn.contains(e.target)) && !(e.target.closest && e.target.closest('#langMenu'))) { e.preventDefault(); e.stopPropagation() }
    }, true)
  })
  refresh()
  return { refresh: refresh, open: open, menu: menu }
}
