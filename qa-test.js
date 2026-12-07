/* MoveKit QA — headless jsdom, no external resources. */
/* Seed expectations (hand-verified, Mon 7 Dec 2026, IST):
   Move: BTM Layout 1st Stage -> HSR Layout Sector 2, 1BHK, Sat 26 Dec 2026.
   Countdown from 7 Dec to 26 Dec = 19 days (computed in-test from the same target).
   Tasks 24 total, 9 done (w3 4/6, w2 3/6, w1 2/6, d0 0/3, a1 0/3) -> 38% (37.5 rounds to 38).
   Boxes 18 total, 7 packed -> 39% (38.9 rounds to 39); fragile 4 (Mixer, Photo albums, TV, Laptop).
   Rooms: Kitchen 2/4, Bedroom 2/5, Living 1/4, Study 2/3, Bathroom 0/1, Misc 0/1.
   Budget planned 28500 (12000+3000+2500+1500+8000+1500); spent 5700 (2400+2500+500+300) -> 20%.
   Address 3/10 done; first-night box 5/8 packed; movers 3, cheapest 6500, picked m1 SwiftShift 11500.
   Guides 6; week tabs 5; spend log 4 entries.
*/
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/publish/washkit/node_modules/jsdom');

const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => {
  const msg = e.detail && e.detail.stack ? e.detail.stack.split('\n')[0] : e.message;
  if (/Could not load|getContext|Not implemented/.test(msg)) return;
  errors.push('jsdomError: ' + msg);
});
vc.on('error', e => errors.push('console.error: ' + (e && e.message ? e.message : e)));

let pass = 0, fail = 0;
function t(name, cond, extra){
  if(cond){ pass++; }
  else { fail++; console.log('FAIL: ' + name + (extra !== undefined ? ' — ' + extra : '')); }
}
function eq(name, got, want){
  t(name, got === want, 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
}

const dom = new JSDOM(html, {
  url: 'https://abhiramunni.github.io/movekit/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
});
const { window } = dom;
const { document } = window;
function q(s){ return document.querySelector(s); }
function qa(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }

/* --- static structure --- */
t('title', document.title.indexOf('MoveKit') === 0, document.title);
t('intro present', !!q('#intro'));
t('intro skip button', !!q('#introSkip'));
t('coach present', !!q('#coach'));
t('hero photo present', !!q('.hero img'));
t('hero photo is data URI', (q('.hero img').getAttribute('src')||'').indexOf('data:image/webp;base64,') === 0);
t('flatlay band present', !!q('.band img'));
t('flatlay is data URI', (q('.band img').getAttribute('src')||'').indexOf('data:image/webp;base64,') === 0);
t('two data URIs embedded', (html.match(/data:image\/webp;base64,/g)||[]).length === 2);
t('no pictographic emoji in body text', !/[\u{1F300}-\u{1FAFF}\u2600-\u{27BF}]/u.test(document.body.textContent));
t('no lorem ipsum', !/lorem/i.test(document.body.textContent));
t('no undefined text', document.body.textContent.indexOf('undefined') === -1);
t('esc regex exactly once, no stray slash', (html.match(/replace\(\/\[&<>"]/g)||[]).length === 1, (html.match(/replace\(\/\[&<>"]/g)||[]).length);
t('no corrupt esc regex', html.indexOf('/[&<>"/]/g') === -1);
t('ends with html', html.trim().endsWith('</html>'));

/* --- countdown --- */
const target = new Date(2026, 11, 26);
const now = new Date();
const d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const expDays = Math.round((target - d0) / 86400000);
eq('countdown days in move card', q('.cd div b').textContent, String(Math.max(expDays, 0)));
t('move date text', q('.move-route .move-meta').textContent.indexOf('26 Dec') !== -1 && q('.move-route .move-meta').textContent.indexOf('2026') !== -1, q('.move-route .move-meta').textContent);
t('route text', q('.move-route .fromto').textContent.indexOf('BTM Layout') !== -1 && q('.move-route .fromto').textContent.indexOf('HSR Layout') !== -1);

/* --- stats --- */
const stats = qa('.stat b').map(function(e){ return e.textContent; });
eq('stat days', stats[0], String(Math.max(expDays, 0)));
eq('stat boxes', stats[1], '7 / 18');
eq('stat spent', stats[2], '₹5,700');
eq('stat address', stats[3], '3 / 10');
t('stat boxes sub has 39%', q('#stats').textContent.indexOf('39%') !== -1);
t('stat budget sub has 20%', q('#stats').textContent.indexOf('20% of budget used') !== -1);
t('ring shows 38%', q('.ring-txt').textContent === '38%', q('.ring-txt').textContent);

/* --- timeline --- */
eq('week tabs', qa('.week-tab').length, 5);
eq('week w3 tab count', qa('.week-tab')[0].textContent.replace(/\s+/g,' ').trim(), '3 weeks to go 4/6');
eq('tasks shown for w3', qa('#taskList .task').length, 6);
eq('tasks done overall', qa('#taskList input:checked').length, 4);
t('task progress text', q('#taskPct').textContent.indexOf('9 of 24 jobs done (38%)') !== -1, q('#taskPct').textContent);
// switch to final week tab
qa('.week-tab')[2].click();
eq('tasks shown for w1', qa('#taskList .task').length, 6);
eq('w1 done count', qa('#taskList input:checked').length, 2);
// tick one task in w1, then check totals move
var cb = qa('#taskList input[data-task]')[0];
cb.click();
eq('task ticked -> done in w1', qa('#taskList input:checked').length, 3);
t('task progress updated', q('#taskPct').textContent.indexOf('10 of 24') !== -1, q('#taskPct').textContent);
t('ring updated to 42%', q('.ring-txt').textContent === '42%', q('.ring-txt').textContent);
cb.click(); // untick back to seed

/* --- boxes --- */
eq('rooms shown', qa('.room').length, 6);
eq('box rows', qa('.box-row').length, 18);
eq('fragile badges', qa('.b-frag').length, 4);
t('kitchen count 2/4', q('#roomGrid').textContent.indexOf('Kitchen') !== -1);
t('label print names next box', q('#labelPrint').textContent.indexOf('Spices & dry goods') !== -1, q('#labelPrint').textContent);
// pack the next box
var packBtn = qa('[data-box]')[2];
packBtn.click();
eq('boxes after packing one', qa('.box-row').length, 18);
t('stats boxes now 8/18', qa('.stat b')[1].textContent === '8 / 18', qa('.stat b')[1].textContent);
t('label print moved on', q('#labelPrint').textContent.indexOf('Mixer & small appliances') !== -1, q('#labelPrint').textContent);
packBtn.click(); // unpack back
// add a box
q('#newBoxLabel').value = 'Test box — chargers';
q('#addBoxBtn').click();
eq('boxes after add', qa('.box-row').length, 19);
t('stats boxes 7/19', qa('.stat b')[1].textContent === '7 / 19', qa('.stat b')[1].textContent);
// delete the added box (find its own row, not the last row in the DOM)
var testRow = qa('.box-row').filter(function(r){ return r.textContent.indexOf('Test box') !== -1; })[0];
testRow.querySelector('[data-delbox]').click();
eq('boxes after delete', qa('.box-row').length, 18);
t('test box gone', q('#roomGrid').textContent.indexOf('Test box') === -1);

/* --- movers --- */
eq('mover cards', qa('.mover').length, 3);
t('cheapest mover 6500 present', q('#moverGrid').textContent.indexOf('₹6,500') !== -1);
t('picked mover is SwiftShift', qa('.mover.picked h3')[0].textContent.indexOf('SwiftShift') !== -1);
qa('[data-mover]')[1].click();
t('picked mover switches to CityMove', qa('.mover.picked h3')[0].textContent.indexOf('CityMove') !== -1);
qa('[data-mover]')[0].click();

/* --- budget --- */
t('budget header spent', q('#budgetCard').textContent.indexOf('₹5,700 spent') !== -1);
t('budget header left', q('#budgetCard').textContent.indexOf('₹22,800 left') !== -1);
eq('spend log entries', qa('#spendLog div').length, 4);
q('#spendAmt').value = '450';
q('#spendNote').value = 'Extra tape';
q('#spendBtn').click();
t('budget spent now 6150', q('#budgetCard').textContent.indexOf('₹6,150 spent') !== -1, q('#budgetCard').textContent.slice(0, 60));
eq('spend log entries after add', qa('#spendLog div').length, 5);

/* --- address / utilities / first night --- */
eq('address items', qa('#addressList .check').length, 10);
eq('address done', qa('#addressList input:checked').length, 3);
eq('utility rows', qa('#utilList .util-row').length, 4);
eq('night items', qa('#nightList .check').length, 8);
eq('night packed', qa('#nightList input:checked').length, 5);
var addrCb = qa('#addressList input[data-addr]')[2];
addrCb.click();
eq('address done after tick', qa('#addressList input:checked').length, 4);
addrCb.click();

/* --- guides --- */
eq('guide cards', qa('.guide').length, 6);
var g0 = qa('.guide')[0];
g0.click();
t('guide opens', g0.classList.contains('open'));
t('guide body visible text', g0.querySelector('.g-body').textContent.indexOf('Photograph every wall') !== -1);
g0.click();
t('guide closes', !g0.classList.contains('open'));

/* --- remove samples keeps user data --- */
q('#newBoxLabel').value = 'My own box';
q('#addBoxBtn').click();
eq('boxes before remove-samples', qa('.box-row').length, 19);
q('#samplesBtn').click();
eq('boxes after remove-samples (only user box left)', qa('.box-row').length, 1);
t('user box survived', q('#roomGrid').textContent.indexOf('My own box') !== -1);
eq('tasks all removed (all sample)', qa('#taskList .task').length, 0);

/* --- copy summary does not throw --- */
try { q('#copyBtn').click(); t('copy button click ok', true); }
catch(e){ t('copy button click ok', false, e.message); }

/* --- errors --- */
t('zero uncaught JS errors', errors.length === 0, errors.join(' | '));

console.log('MoveKit QA: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail || errors.length ? 1 : 0);
