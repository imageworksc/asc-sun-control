/* =========================================================================
   Atlantic Sun Control — Mega menu
   menu.js — builds the navbar links, the Products & Services dropdown and
   the mobile drawer from one list of categories
   ========================================================================= */

/* Pages on the live Atlantic Sun Control site */
const site = (path) => `https://www.atlanticsun.net${path}`;

const CATS = [
  {
    head: 'Safety & Security Films',
    href: site('/safety-security-films'),
    items: [
      ['Anti-Intrusion', '/safety-and-security-window-film'],
      ['Blast Mitigation', '/blast-mitigation-film'],
      ['Radio Frequency Shielding', '/radio-frequency-shielding-film'],
      ['Anti-Graffiti Films', '/anti-graffiti-film'],
      ['Casper Cloaking Film', '/casper-cloaking-film'],
    ],
  },
  {
    head: 'Sun Control',
    href: site('/solar-window-films'),
    items: [
      ['Anti-Glare Window Film', '/anti-glare-window-film'],
      ['Heat Control Window Films', '/heat-control-window-film'],
      ['UV Window Film', '/products/solar-window-films/uv-window-film'],
      ['Low-E Films', '/low-e-films'],
      ['Blinds & Shades', '/products/blinds-and-shades'],
    ],
  },
  {
    head: 'Decorative Films & Graphics',
    href: site('/decorative-frosted-films'),
    items: [
      ['Custom Window Films & Graphics', '/custom-window-film'],
      ['Signs, Graphics & Logos', '/signs-graphics-logos'],
      ['Wall Murals', '/wall-murals'],
      ['Frosted & Etch Look Films', '/frosted-window-films'],
    ],
  },
  {
    head: 'Privacy Films',
    href: site('/privacy-window-glass-films'),
    items: [
      ['Frosted / Etch Look Films', '/frosted-window-films'],
      ['Smart Films', '/electric-privacy-glass-films'],
      ['Blinds & Shades', '/products/blinds-and-shades'],
      ['One-Way Mirror Films', '/one-way-mirror-film'],
      ['Casper Cloaking Film', '/casper-cloaking-film'],
    ],
  },
  {
    head: 'Specialty Films',
    href: site('/solutions-overview'),
    items: [
      ['Casper Cloaking Film', '/casper-cloaking-film'],
      ['Smart Films', '/electric-privacy-glass-films'],
      ['Architectural Finishes', '/architectural-finishes'],
      ['Blackout Films', '/blackout-film'],
    ],
  },
].map((cat) => ({ ...cat, items: cat.items.map(([label, path]) => ({ label, href: site(path) })) }));

/* "About" opens a short list: the About Us page, then the Resources pages of the live site */
const ABOUT = [
  ['About Us', '/about-us'],
  ['Tinting FAQs', '/faqs'],
  ['Blogs & Articles', '/blog'],
  ['Case Studies', '/case-studies'],
  ['Tinting Benefits', '/benefits'],
  ['Gallery', '/gallery'],
].map(([label, path]) => ({ label, href: site(path) }));

const TOP = [
  { label: 'About', sub: ABOUT },
  { label: 'Products & Services', dropdown: true },
  { label: 'Who We Serve', href: '#serve' },
];

/* Creates an element with an optional class and text */
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
};

/* Placeholder links (#) don't jump to the top of the page */
const isPlaceholder = (link) => link.getAttribute('href') === '#';

const link = (className, text, href = '#') => {
  const a = el('a', className, text);
  a.href = href;
  return a;
};

/* ---------------------------------------------------------------------
   Desktop: top links + "Products & Services" panel — a row of categories
   under the bar, each with its own dropdown of products
   --------------------------------------------------------------------- */
const initDesktop = (bar) => {
  const nav = bar.querySelector('#ascNav');
  const panel = bar.querySelector('#ascPanel');
  const hover = window.matchMedia('(hover: hover)').matches;
  let dropBtn = null;
  let open = false;
  const subs = [];

  /* A top link with its own grey row under the bar (About), built like the
     Products & Services row: the same tab, colours and type */
  const addSub = (li, item, i) => {
    const btn = el('button', 'asc-navbtn');
    btn.type = 'button';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', `asc-sub-${i}`);
    btn.append(el('span', null, item.label), el('span', 'asc-caret'));
    const row = el('div', 'asc-panel asc-panel--sub');
    row.id = `asc-sub-${i}`;
    const inner = el('div', 'asc-panel__inner');
    const list = el('ul', 'asc-dd-cats');
    item.sub.forEach(({ label, href }) => {
      const cell = el('li', 'asc-dd-item');
      cell.append(link('asc-dd-cat', label, href));
      list.append(cell);
    });
    inner.append(list);
    row.append(inner);
    bar.append(row);
    li.append(btn);
    subs.push({ li, btn, row });
  };

  /* Opens one top link's row (or none with null) */
  const showSub = (target) => {
    subs.forEach(({ btn, row }) => {
      const on = btn === target;
      row.classList.toggle('is-open', on);
      btn.setAttribute('aria-expanded', on);
    });
  };

  TOP.forEach((item, i) => {
    const li = el('li');
    if (item.dropdown) {
      dropBtn = el('button', 'asc-navbtn');
      dropBtn.type = 'button';
      dropBtn.setAttribute('aria-expanded', 'false');
      dropBtn.setAttribute('aria-controls', panel.id);
      dropBtn.append(el('span', null, item.label), el('span', 'asc-caret'));
      li.append(dropBtn);
    } else if (item.sub) {
      addSub(li, item, i);
    } else {
      li.append(link('asc-navbtn', item.label, item.href));
    }
    nav.append(li);
  });

  const row = el('div', 'asc-panel__inner');
  const cats = el('ul', 'asc-dd-cats');
  row.append(cats);
  panel.append(row);

  const items = CATS.map((cat, i) => {
    const li = el('li', 'asc-dd-item');
    const head = el('button', 'asc-dd-cat', cat.head);
    head.type = 'button';
    head.setAttribute('aria-expanded', 'false');
    head.setAttribute('aria-controls', `asc-dd-${i}`);

    const drop = el('div', 'asc-dd-drop');
    drop.id = `asc-dd-${i}`;
    const list = el('ul', 'asc-dd-list');
    cat.items.forEach(({ label, href }) => {
      const item = el('li');
      item.append(link(null, label, href));
      list.append(item);
    });
    const foot = el('div', 'asc-dd-foot');
    foot.append(link('asc-btn-line', `View ${cat.head}`, cat.href));
    drop.append(list, foot);

    li.append(head, drop);
    cats.append(li);
    return li;
  });

  /* Opens one category's dropdown (or none with -1) */
  const showCat = (n) => {
    items.forEach((li, i) => {
      li.classList.toggle('is-open', i === n);
      li.querySelector('.asc-dd-cat').setAttribute('aria-expanded', i === n);
    });
  };

  items.forEach((li, i) => {
    li.addEventListener('mouseenter', () => showCat(i));
    li.addEventListener('mouseleave', () => showCat(-1));
    li.addEventListener('focusin', () => showCat(i));
    li.querySelector('.asc-dd-cat').addEventListener('click', () => showCat(li.classList.contains('is-open') ? -1 : i));
  });

  const setOpen = (on) => {
    open = on;
    dropBtn.setAttribute('aria-expanded', on);
    panel.classList.toggle('is-open', on);
    if (!on) showCat(-1);
    if (on) showSub(null);
  };

  dropBtn.addEventListener('click', () => setOpen(!open));
  if (hover) {
    dropBtn.addEventListener('mouseenter', () => setOpen(true));
    nav.addEventListener('mouseover', (e) => {
      const item = e.target.closest('.asc-navbtn');
      if (!item) return;
      if (item !== dropBtn) setOpen(false);
      if (!subs.some(({ btn }) => btn === item)) showSub(null);
    });
    bar.addEventListener('mouseleave', () => { setOpen(false); showSub(null); });
  }

  subs.forEach(({ li, btn, row: subRow }) => {
    const links = [...subRow.querySelectorAll('a')];
    /* the next top link, where Tab goes after the last link of the row */
    const after = () => li.nextElementSibling && li.nextElementSibling.querySelector('.asc-navbtn');
    btn.addEventListener('click', () => {
      const on = btn.getAttribute('aria-expanded') !== 'true';
      if (on) setOpen(false);
      showSub(on ? btn : null);
    });
    if (hover) {
      btn.addEventListener('mouseenter', () => { setOpen(false); showSub(btn); });
    }
    /* keyboard: the row sits at the end of the bar in the page, so Tab is
       passed from the button into the row and from the row to the next link */
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' && !e.shiftKey && btn.getAttribute('aria-expanded') === 'true') {
        e.preventDefault();
        links[0].focus();
      }
    });
    subRow.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey && e.target === links[0]) {
        e.preventDefault();
        btn.focus();
      } else if (!e.shiftKey && e.target === links[links.length - 1] && after()) {
        e.preventDefault();
        showSub(null);
        after().focus();
      }
    });
    subRow.addEventListener('focusout', (e) => {
      if (!subRow.contains(e.relatedTarget) && e.relatedTarget !== btn) showSub(null);
    });
    subRow.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      if (isPlaceholder(a)) e.preventDefault();
      showSub(null);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (open) {
      setOpen(false);
      dropBtn.focus();
    }
    const openSub = subs.find(({ btn }) => btn.getAttribute('aria-expanded') === 'true');
    if (openSub) {
      showSub(null);
      openSub.btn.focus();
    }
  });
  panel.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    if (isPlaceholder(a)) e.preventDefault();
    setOpen(false);
  });
};

/* ---------------------------------------------------------------------
   Mobile: burger + drawer with collapsible categories
   --------------------------------------------------------------------- */
const initMobile = (bar) => {
  const burger = bar.querySelector('#ascBurger');
  const drawer = bar.querySelector('#ascMnav');

  drawer.append(el('div', 'asc-mnav__group', 'Products & Services'));
  CATS.forEach((cat) => {
    const sec = el('div', 'asc-msec');
    const head = el('button', 'asc-mbtn');
    head.type = 'button';
    head.setAttribute('aria-expanded', 'false');
    head.append(el('span', null, cat.head), el('span', 'asc-caret'));
    const body = el('div', 'asc-mbody');
    body.hidden = true;
    const list = el('ul');
    cat.items.forEach(({ label, href }) => {
      const li = el('li');
      li.append(link(null, label, href));
      list.append(li);
    });
    const all = el('li');
    all.append(link('asc-mall', `View ${cat.head}`, cat.href));
    list.append(all);
    body.append(list);
    head.addEventListener('click', () => {
      const expanded = head.getAttribute('aria-expanded') === 'true';
      head.setAttribute('aria-expanded', !expanded);
      body.hidden = expanded;
    });
    sec.append(head, body);
    drawer.append(sec);
  });

  TOP.filter((item) => !item.dropdown).forEach((item) => {
    const sec = el('div', 'asc-msec');
    if (item.sub) {
      /* About: collapsible, like the product categories */
      const head = el('button', 'asc-mbtn');
      head.type = 'button';
      head.setAttribute('aria-expanded', 'false');
      head.append(el('span', null, item.label), el('span', 'asc-caret'));
      const body = el('div', 'asc-mbody');
      body.hidden = true;
      const list = el('ul');
      item.sub.forEach(({ label, href }) => {
        const li = el('li');
        li.append(link(null, label, href));
        list.append(li);
      });
      body.append(list);
      head.addEventListener('click', () => {
        const expanded = head.getAttribute('aria-expanded') === 'true';
        head.setAttribute('aria-expanded', !expanded);
        body.hidden = expanded;
      });
      sec.append(head, body);
    } else {
      sec.append(link('asc-mbtn', item.label, item.href));
    }
    drawer.append(sec);
  });

  /* Reuse the bar's call-to-action and phone link */
  const actions = el('div', 'asc-mactions');
  const tel = bar.querySelector('.asc-actions .asc-tel').cloneNode(true);
  tel.querySelector('.asc-tel-num').className = '';
  tel.classList.add('asc-btn-line');
  actions.append(bar.querySelector('.asc-actions .asc-cta').cloneNode(true), tel);
  drawer.append(actions);

  const setOpen = (on) => {
    burger.setAttribute('aria-expanded', on);
    burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
    drawer.hidden = !on;
  };

  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  drawer.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    if (isPlaceholder(a)) e.preventDefault();
    setOpen(false);
  });
};

const bar = document.getElementById('ascBar');
if (bar) {
  initDesktop(bar);
  initMobile(bar);
}
