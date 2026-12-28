/* Beat Educations, version 3 */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const WA = '919946363311', MAIL = 'info@beateducations.com';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = { get: k => { try { return sessionStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { sessionStorage.setItem(k, v) } catch (e) {} } };

  /* header shadow */
  const hd = $('.hd'); const onScroll = () => hd && hd.classList.toggle('sc', scrollY > 8); addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* schools dropdown */
  const dd = $('.dd'), ddb = dd && $('button', dd);
  if (dd) {
    let t; const open = v => { dd.classList.toggle('open', v); ddb.setAttribute('aria-expanded', v) };
    ddb.addEventListener('click', () => open(!dd.classList.contains('open')));
    dd.addEventListener('mouseenter', () => { clearTimeout(t); matchMedia('(hover:hover)').matches && open(true) });
    dd.addEventListener('mouseleave', () => { t = setTimeout(() => open(false), 160) });
    document.addEventListener('click', e => { if (!dd.contains(e.target)) open(false) });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') open(false) });
  }

  /* mobile menu */
  const mp = $('.mpanel'), mb = $('.mb');
  const menu = v => { if (!mp) return; mp.hidden = !v; mb.setAttribute('aria-expanded', v); document.body.style.overflow = v ? 'hidden' : ''; if (v) $('.mx', mp).focus() };
  mb && mb.addEventListener('click', () => menu(true));
  mp && mp.addEventListener('click', e => { if (e.target === mp || e.target.closest('.mx') || e.target.closest('a')) menu(false) });

  /* tabs */
  $$('[role=tablist]').forEach(list => {
    const tabs = $$('[role=tab]', list);
    const pick = (t, focus) => { tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; const p = document.getElementById(b.getAttribute('aria-controls')); if (p) p.hidden = !on }); focus && t.focus() };
    tabs.forEach((b, i) => {
      b.tabIndex = b.getAttribute('aria-selected') === 'true' ? 0 : -1;
      b.addEventListener('click', () => pick(b));
      b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true) } });
    });
    list._pick = pick;
  });
  $$('[data-jump]').forEach(a => a.addEventListener('click', () => { const t = document.getElementById('jt-' + a.dataset.jump); if (t) t.click() }));


  /* headline thin-to-bold on load */
  $$('.hb').forEach(h => { $$('.w', h).forEach((w, i) => w.style.setProperty('--d', i)); requestAnimationFrame(() => requestAnimationFrame(() => h.classList.add('go'))) });

  /* count up numbers */
  const fmt = (n, tpl) => { const s = Math.round(n).toLocaleString('en-IN'); return tpl.replace(/[0-9][0-9,]*/, s) };
  const countUp = el => { const to = +el.dataset.count, tpl = el.textContent, t0 = performance.now(), dur = 1400; const step = t => { const p = Math.min(1, (t - t0) / dur), e2 = 1 - Math.pow(1 - p, 3); el.textContent = fmt(to * e2, tpl); if (p < 1) requestAnimationFrame(step); else el.textContent = tpl }; requestAnimationFrame(step) };
  const cio = 'IntersectionObserver' in window && !calm ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target) } }), { threshold: .6 }) : null;
  cio && $$('[data-count]').forEach(el => cio.observe(el));
  $$('.steps').forEach(s => $$('.n', s).forEach((n, i) => n.style.setProperty('--k', i)));

  /* reveal on scroll */
  const io = 'IntersectionObserver' in window && !calm ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  $$('.sh, .slist li, .stories li, .modes li, .tg, .courses li, .steps, .map, .regions, .progs li, .cens li, .posts li, .vids li, .who2, .vm, .fnd, .culture, .stripes, .book').forEach(el => { if (io) { el.classList.add('rv'); io.observe(el) } else el.classList.add('in') });
  const map = $('.map'); if (map && !io) map.classList.add('in');

  /* forms */
  const msg = (f, d) => {
    const L = [];
    if (f === 'booking') { L.push('Hi Beat, I would like to book a free counselling session.'); }
    else if (f === 'quick') { L.push('Hi Beat, please call me back about your courses.'); }
    L.push('Name: ' + d.name, 'Phone: ' + d.phone, 'I am: ' + d.who, 'Interested in: ' + d.school);
    if (d.course) L.push('Course: ' + d.course);
    if (f === 'booking') { L.push('Meeting: ' + d.mode + (d.centre ? ' (' + d.centre + ')' : ''), 'Preferred date: ' + d.date, 'Preferred time: ' + d.time + ' IST'); }
    return L.join('\n');
  };
  $$('form[data-form]').forEach(form => {
    const kind = form.dataset.form, mode = $('[data-mode]', form), cen = $('.cen', form);
    mode && mode.addEventListener('change', () => { cen.hidden = mode.value !== 'At a centre'; $('select', cen).required = !cen.hidden });
    form.addEventListener('submit', e => {
      e.preventDefault();
      let bad = null;
      $$('input,select', form).forEach(el => { const no = el.closest('[hidden]') ? false : !el.checkValidity() || (el.type === 'tel' && el.value.replace(/\D/g, '').length < 7); el.classList.toggle('bad', no); el.setAttribute('aria-invalid', no); if (no && !bad) bad = el });
      if (bad) { bad.focus(); return }
      const d = Object.fromEntries(new FormData(form)); d.course = form.dataset.course || '';
      const ok = $('.ok', form); if (ok) ok.hidden = false;
      if (kind === 'apply') {
        const body = `Applying for: ${d.role}\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nSubject area: ${d.subject}\nExperience: ${d.exp} years\nLinkedIn or portfolio: ${d.link || '-'}\n\n(CV attached)`;
        location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Application: ' + d.role)}&body=${encodeURIComponent(body)}`;
      } else {
        window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg(kind, d))}`, '_blank', 'noopener');
        if (kind === 'quick') { store.set('beat-pop', 'done'); setTimeout(closePop, 1200) }
      }
    });
    $$('input,select', form).forEach(el => el.addEventListener('input', () => { if (el.checkValidity()) { el.classList.remove('bad'); el.removeAttribute('aria-invalid') } }));
  });

  /* book counselling links: scroll to the page's booking form and prefill */
  $$('[data-book]').forEach(a => a.addEventListener('click', e => {
    const bk = document.getElementById('book'); if (!bk) return;
    e.preventDefault(); const f = $('form', bk);
    if (a.dataset.course && f) f.dataset.course = a.dataset.course;
    bk.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    setTimeout(() => { const i = $('input', bk); i && i.focus({ preventScroll: true }) }, calm ? 0 : 600);
  }));
  $$('[data-role]').forEach(a => a.addEventListener('click', () => { const s = $('#apply select[name=role]'); if (s) s.value = a.dataset.role }));

  /* popup form: once per session, after 25 seconds or when leaving on desktop */
  const pop = $('.pop'); let last = null;
  function openPop() { if (!pop || store.get('beat-pop') || !pop.hidden || !$('.vmod').hidden) return; last = document.activeElement; pop.hidden = false; store.set('beat-pop', 'seen'); $('input', pop).focus() }
  function closePop() { if (!pop || pop.hidden) return; pop.hidden = true; last && last.focus && last.focus() }
  if (pop) {
    setTimeout(openPop, 25000);
    document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 4 && scrollY > 400) openPop() });
    pop.addEventListener('click', e => { if (e.target === pop || e.target.closest('.px')) closePop() });
  }

  /* video modal */
  const vm = $('.vmod'), vv = vm && $('video', vm); let vlast = null;
  const closeV = () => { if (!vm || vm.hidden) return; vv.pause(); vv.removeAttribute('src'); vv.load(); vm.hidden = true; vlast && vlast.focus() };
  $$('[data-video]').forEach(b => b.addEventListener('click', () => { vlast = b; vv.src = b.dataset.video; vm.hidden = false; vv.play().catch(() => {}); $('.px', vm).focus() }));
  vm && vm.addEventListener('click', e => { if (e.target === vm || e.target.closest('.px')) closeV() });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); closeV(); menu(false) } });

})();
