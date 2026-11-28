/* --------------------------------------------------------------------------
   CSS-drawn device mockups.
   Any element like <div data-mock="lg-home"></div> is replaced by a device.
   These are stand-ins: once you export real screens from Figma and drop them
   into assets/work/..., the matching <figure class="shot" data-src="..."> shows
   your image on top automatically (see README).
   -------------------------------------------------------------------------- */
(() => {
  'use strict';

  const phone = (inner) =>
    `<div class="phone"><div class="phone__screen">${inner}<span class="island"></span></div></div>`;
  const sbar = '<div class="sbar"><span>9:41</span><b><i></i><i></i></b></div>';
  const homeInd = '<span class="home-ind"></span>';

  const lgTabbar =
    '<div class="ui-lg__tabbar"><div class="ui-lg__tabs glass"><b class="on"></b><b></b><b></b><b></b></div><span class="ui-lg__search glass"></span></div>';
  const lgTop =
    '<div class="ui-lg__topbar"><span class="ui-lg__btn glass"></span><span class="ui-lg__pill glass"><i></i><i></i></span></div>';

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const MOCKS = {
    /* Liquid Glass — iPhone */
    'lg-home': () =>
      phone(
        `<div class="ui-lg">${sbar}<div class="ui-lg__hero"></div>${lgTop}` +
          '<div class="ui-lg__title"><small>Today</small>Discover</div>' +
          '<span class="ui-lg__chip glass">Explore</span>' +
          '<div class="ui-lg__body"><div class="ui-lg__h">For you <span>See all</span></div>' +
          '<div class="ui-lg__cards"><div class="ui-lg__card"></div><div class="ui-lg__card"></div></div></div>' +
          `${lgTabbar}${homeInd}</div>`
      ),
    'lg-sheet': () =>
      phone(
        `<div class="ui-lg">${sbar}<div class="ui-lg__hero" style="height:100%"></div>${lgTop}` +
          '<div class="ui-lg__title" style="top:60cqw"><small>Details</small>Your<br>space</div>' +
          '<div class="ui-lg__sheet glass"><div class="grab"></div><div class="line"></div><div class="line s"></div><div class="line" style="width:48%"></div><div class="cta"></div></div>' +
          `${homeInd}</div>`
      ),
    'lg-dark': () =>
      phone(
        `<div class="ui-lg ui-lg--dark">${sbar}<div class="ui-lg__hero" style="filter:hue-rotate(-30deg)"></div>${lgTop}` +
          '<div class="ui-lg__title"><small>Tonight</small>Explore</div>' +
          '<span class="ui-lg__chip glass glass--dark">Open</span>' +
          '<div class="ui-lg__body"><div class="ui-lg__h">Recent <span>All</span></div>' +
          '<div class="ui-lg__cards"><div class="ui-lg__card"></div><div class="ui-lg__card"></div></div></div>' +
          `<div class="ui-lg__tabbar"><div class="ui-lg__tabs glass glass--dark"><b></b><b class="on"></b><b></b><b></b></div><span class="ui-lg__search glass glass--dark"></span></div>${homeInd}</div>`
      ),

    /* Liquid Glass — iPhone Duo (two screens) */
    duo: () => {
      const rows = '<div class="duo__row on"><i></i><span></span></div><div class="duo__row"><i></i><span></span></div><div class="duo__row"><i></i><span></span></div><div class="duo__row"><i></i><span></span></div><div class="duo__row"><i></i><span></span></div>';
      return (
        '<div class="duo"><div class="duo__screen">' +
        `<div class="duo__pane duo__pane--list"><span class="duo__side glass"></span><h4>Library</h4>${rows}</div>` +
        '<div class="duo__pane duo__pane--detail"><div class="duo__title">Made for<br>two screens</div><div class="duo__toolbar glass"><i></i><i></i><i></i><i></i></div></div>' +
        '</div></div>'
      );
    },

    /* Complaint app */
    'cp-form': () =>
      phone(
        `<div class="ui-cp">${sbar}<div class="ui-cp__nav"><i></i><span>Step 2 of 4</span><i></i></div>` +
          '<h5>What happened?</h5>' +
          '<div class="ui-cp__steps"><b class="on"></b><b class="on"></b><b></b><b></b></div>' +
          '<div class="ui-cp__label">Category</div>' +
          '<div class="ui-cp__chips"><span>Delivery</span><span class="on">Product</span><span>Billing</span><span>Service</span></div>' +
          '<div class="ui-cp__label">Describe the issue</div>' +
          '<div class="ui-cp__field"><i></i><i></i><i></i></div>' +
          '<div class="ui-cp__label">Photos</div>' +
          '<div class="ui-cp__uploads"><i class="img"></i><i></i><i></i></div>' +
          `<div class="ui-cp__btn">Continue</div>${homeInd}</div>`
      ),
    'cp-track': () =>
      phone(
        `<div class="ui-cp">${sbar}<div class="ui-cp__nav"><i></i><span>Tracking</span><i></i></div>` +
          '<div class="ui-cp__ticket"><small>Request</small><strong>Damaged item</strong><span>● In review</span></div>' +
          '<ul class="ui-cp__timeline">' +
          '<li class="done"><b>Submitted</b><i></i></li>' +
          '<li class="done"><b>Received</b><i></i></li>' +
          '<li class="now"><b>In review</b><i></i></li>' +
          '<li><b>Resolved</b><i></i></li></ul>' +
          `<div class="ui-cp__btn" style="background:#127a57">Message support</div>${homeInd}</div>`
      ),

    /* IKEA app */
    'ik-home': () =>
      phone(
        `<div class="ui-ik">${sbar}<div class="ui-ik__search"><span></span></div>` +
          '<div class="ui-ik__banner"><b>Small spaces, big ideas</b><span>Shop now</span></div>' +
          '<div class="ui-ik__chips"><span class="on">Living</span><span>Bedroom</span><span>Kitchen</span></div>' +
          '<div class="ui-ik__grid">' +
          '<div class="ui-ik__item"><div class="ui-ik__img fx-lamp"></div><i></i><i></i><span class="ui-ik__add"></span></div>' +
          '<div class="ui-ik__item"><div class="ui-ik__img fx-sofa"></div><i></i><i></i><span class="ui-ik__add"></span></div>' +
          '<div class="ui-ik__item"><div class="ui-ik__img fx-chair"></div><i></i><i></i><span class="ui-ik__add"></span></div>' +
          '<div class="ui-ik__item"><div class="ui-ik__img fx-shelf"></div><i></i><i></i><span class="ui-ik__add"></span></div>' +
          '</div>' +
          `<div class="ui-ik__tab"><i class="on"></i><i></i><i></i><i></i></div>${homeInd}</div>`
      ),
    'ik-pdp': () =>
      phone(
        `<div class="ui-ik">${sbar}<div class="ui-ik__pdp-img fx-sofa"></div>` +
          '<div class="ui-ik__price">499<sup>.99</sup></div>' +
          '<div class="ui-ik__item"><i></i><i></i></div>' +
          '<div class="ui-ik__dots"><i></i><i></i><i></i></div>' +
          '<div class="ui-cp__field" style="height:20cqw;border-radius:3.6cqw"><i></i><i></i></div>' +
          `<div class="ui-ik__cta">Add to bag</div>${homeInd}</div>`
      ),

    /* Web — browser frame with a brand-tinted layout (no logos, just type) */
    web: (d) =>
      `<div class="browser brand-${esc(d.brand || 'more')}"><div class="browser__bar"><i></i><i></i><i></i><span></span></div>` +
      `<div class="site"><div class="site__nav">${esc(d.name || '')}<span><i></i><i></i><i></i></span></div>` +
      `<div class="site__hero"><b>${d.headline || esc(d.name || '')}</b><span>${esc(d.cta || 'Shop now')}</span></div>` +
      '<div class="site__grid"><i></i><i></i><i></i><i></i></div></div></div>',
  };

  document.querySelectorAll('[data-mock]').forEach((el) => {
    const make = MOCKS[el.dataset.mock];
    if (!make) return;
    const tpl = document.createElement('template');
    tpl.innerHTML = make(el.dataset).trim();
    const node = tpl.content.firstElementChild;
    el.classList.forEach((c) => node.classList.add(c));
    node.setAttribute('aria-hidden', 'true');
    el.replaceWith(node);
  });
})();
