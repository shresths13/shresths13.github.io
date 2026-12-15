(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  function setTheme(theme) {
    root.dataset.theme = theme;
    themeButton.textContent = theme === 'dark' ? '☼' : '☾';
    themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
    try { localStorage.setItem('ss-theme', theme); } catch (_) {}
  }
  let saved; try { saved = localStorage.getItem('ss-theme'); } catch (_) {}
  setTheme(saved === 'light' ? 'light' : 'dark');
  themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  const menu = document.querySelector('.menu-toggle'), nav = document.querySelector('#nav');
  function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open menu'); }
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  const cases = {
    replay: '<div class="case-kicker">COUNTERFACTUAL EXECUTION</div><h4>43 → 7 <small>ticks / target share</small></h4><p>Simulated shortfall in a selected failure case.</p><div class="bar-row"><div><span>Original policy</span><b>43</b></div><div class="track"><i class="bar bad" style="width:100%"></i></div></div><div class="bar-row"><div><span>Alternative first action</span><b>7</b></div><div class="track"><i class="bar good" style="width:16.28%"></i></div></div><p class="case-note">A hindsight counterfactual on a selected synthetic scenario, not a predicted trading return.</p>',
    performance: '<div class="case-kicker">NATIVE PERFORMANCE</div><h4>300.72×</h4><p>Maximum reported median paired speedup for historical-ID state-copy optimization.</p><div class="bar-row"><div><span>Moderate history workload</span><b>76.36×</b></div><div class="track"><i class="bar good" style="width:25.39%"></i></div></div><div class="bar-row"><div><span>Large history workload</span><b>300.72×</b></div><div class="track"><i class="bar good" style="width:100%"></i></div></div><p class="case-note">Specific synthetic workloads and a specific optimization, not an end-to-end system speedup.</p>',
    quality: '<div class="case-kicker">VALIDATION AT PUBLISHED REVISION</div><h4>204 <small>Python regression tests</small></h4><p>Automated checks with hosted continuous integration.</p><div class="bar-row"><div><span>Brokerage & interface tests (subset)</span><b>42</b></div><div class="track"><i class="bar good" style="width:20.59%"></i></div></div><div class="bar-row"><div><span>All Python regression tests</span><b>204</b></div><div class="track"><i class="bar good" style="width:100%"></i></div></div><p class="case-note">Paper brokerage only. Test success does not establish live-trading safety or profitability.</p>'
  };
  const caseButtons = document.querySelectorAll('[data-case]');
  caseButtons.forEach(button => button.addEventListener('click', () => { caseButtons.forEach(b => b.setAttribute('aria-pressed',String(b===button))); document.querySelector('#case-panel').innerHTML = cases[button.dataset.case]; }));
  const filters = document.querySelectorAll('[data-filter]'), cards = document.querySelectorAll('[data-categories]');
  filters.forEach(button => button.addEventListener('click', () => { filters.forEach(b => b.setAttribute('aria-pressed',String(b===button))); let count=0; cards.forEach(card => {card.hidden = button.dataset.filter !== 'all' && !card.dataset.categories.split(' ').includes(button.dataset.filter); if(!card.hidden)count++;}); document.querySelector('#filter-status').textContent = `${count} projects shown`; }));
  const copy = document.querySelector('.copy-email'), status = document.querySelector('#copy-status');
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(copy.dataset.email); status.textContent = 'Copied!'; } catch (_) { const t = document.createElement('textarea'); t.value=copy.dataset.email; t.style.position='fixed';t.style.opacity='0'; document.body.append(t);t.select(); let ok=false;try{ok=document.execCommand('copy')}catch(_){}t.remove();status.textContent=ok?'Copied!':copy.dataset.email; } });
})();
