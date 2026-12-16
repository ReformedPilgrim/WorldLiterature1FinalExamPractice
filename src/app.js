// ---- app ----
(function () {
  const parsed = parseBank(BANK);
  const QS = parsed.questions, BLANKS = parsed.blanks;
  const QBY = {}; QS.forEach(q => QBY[q.id] = q);
  const SECS = [];
  QS.forEach(q => { if (!SECS.find(s => s.id === q.sec.id)) SECS.push(q.sec); });
  const root = document.getElementById('app');
  const KEY = 'wl1-exam-ladder-v1';

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ico = {
    flag: '<svg class="i" viewBox="0 0 24 24"><path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/></svg>',
    clock: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    left: '<svg class="i" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
    right: '<svg class="i" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    grid: '<svg class="i" viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/></svg>',
    back: '<svg class="i" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/></svg>'
  };

  // ---------- storage ----------
  let store = { attempts: {}, best: {}, tries: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.attempts) store = Object.assign(store, s); } catch (e) {}
  let saveT = null;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function saveSoon() { clearTimeout(saveT); saveT = setTimeout(save, 400); }

  // ---------- helpers ----------
  const isTyped = (ex, b) => ex.typed(b.kind);
  const incl = (ex, b) => !ex.only || ex.only(b.kind);
  const eQS = ex => QS.filter(q => q.blanks.some(b => incl(ex, b)));
  const eBL = ex => BLANKS.filter(b => incl(ex, b));
  const qBl = (ex, q) => q.blanks.filter(b => incl(ex, b));
  const exOf = () => EXAMS[route.n - 1];
  const optCache = {};
  function optionsFor(n, att) {
    const k = n + ':' + att.seed;
    if (!optCache[k]) optCache[k] = buildOptions(parsed, att.seed);
    return optCache[k];
  }
  function fmtTime(s) {
    s = Math.max(0, Math.floor(s));
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(sec).padStart(2, '0');
  }
  function newAttempt(n) {
    const seed = 1 + Math.floor(Math.random() * 1e9);
    const ex = EXAMS[n - 1];
    let order = eQS(ex).map(q => q.id);
    if (ex.shuffle) order = shuffled(order, mulberry32(seed));
    return { seed, order, answers: {}, flags: {}, idx: 0, elapsed: 0, status: 'in', ovr: {} };
  }
  function qStatus(q, att, ex) {
    const bl = qBl(ex, q);
    const have = bl.filter(b => (att.answers[b.id] || '').trim() !== '').length;
    return have === 0 ? '' : have === bl.length ? 'done' : 'part';
  }
  function gradeAll(n, att) {
    const ex = EXAMS[n - 1];
    const per = {}, perQ = {}, perSec = {};
    let correct = 0;
    SECS.forEach(s => perSec[s.id] = { c: 0, t: 0 });
    eQS(ex).forEach(q => {
      const r = gradeQuestion(q, att.answers, b => isTyped(ex, b) && !ex.strict);
      let ok = 0;
      const bl = qBl(ex, q);
      bl.forEach(b => {
        const v = !!r[b.id] || !!att.ovr[b.id];
        per[b.id] = v; if (v) ok++;
        perSec[q.sec.id].t++; if (v) perSec[q.sec.id].c++;
      });
      correct += ok;
      perQ[q.id] = ok === bl.length ? 'ok' : ok === 0 ? 'bad' : 'part';
    });
    return { per, perQ, perSec, correct, total: eBL(ex).length, pct: Math.round(correct / eBL(ex).length * 100) };
  }

  // ---------- routing ----------
  let route = { screen: 'home' };
  let timerId = null, navOpen = false, filter = 'all', lastBlank = null;

  function parseHash() {
    const m = /^#exam-(\d+)$/.exec(location.hash);
    if (!m || +m[1] < 1 || +m[1] > EXAMS.length) return { screen: 'home' };
    const n = +m[1], att = store.attempts[n];
    return { screen: 'exam', n, mode: att && att.status === 'done' ? 'results' : 'intro' };
  }
  function go() { route = parseHash(); navOpen = false; filter = 'all'; render(); window.scrollTo(0, 0); }
  window.addEventListener('hashchange', go);

  // ---------- views ----------
  function autosize(el) { el.style.width = Math.min(34, Math.max(12, el.value.length * 1.05 + 3)) + 'ch'; }
  function sizeAll() { root.querySelectorAll('input.blank').forEach(autosize); }
  function render() {
    stopTimer();
    if (route.screen === 'home') root.innerHTML = viewHome();
    else if (route.mode === 'intro') root.innerHTML = viewIntro(route.n);
    else if (route.mode === 'take' && route.checkpoint) root.innerHTML = viewCheckpoint(route.n);
    else if (route.mode === 'take') { root.innerHTML = viewTake(route.n); startTimer(route.n); }
    else root.innerHTML = viewResults(route.n);
    sizeAll();
  }

  function counts(ex) {
    const all = eBL(ex), typed = all.filter(b => isTyped(ex, b)).length;
    return { typed, mc: all.length - typed, qs: eQS(ex).length, all: all.length };
  }

  function viewHome() {
    const rungs = EXAMS.map(ex => {
      const att = store.attempts[ex.n], c = counts(ex);
      const pctTyped = Math.round(c.typed / c.all * 100);
      let status = '<span class="status">Not started</span>', label = 'Start exam';
      if (att && att.status === 'in') {
        const done = eQS(ex).filter(q => qStatus(q, att, ex) === 'done').length;
        status = `<span class="status"><b>In progress</b> · ${done} of ${c.qs} answered</span>`; label = 'Resume';
      } else if (att && att.status === 'done') {
        const best = store.best[ex.n];
        status = `<span class="status">Best <b>${best}%</b> · ${store.tries[ex.n] || 1} attempt${(store.tries[ex.n] || 1) > 1 ? 's' : ''}</span>`; label = 'Review';
      }
      return `<li class="rung">
        <div class="num"><small>Exam</small>${ex.n}</div>
        <div>
          <h2>${esc(ex.name)}</h2>
          <p>${esc(ex.blurb)}</p>
          <div class="mix" aria-label="${c.typed} typed blanks and ${c.mc} multiple choice">
            <div class="mixbar"><i style="width:${pctTyped}%"></i></div>
            <span class="key">${c.typed} typed</span><span class="key mc">${c.mc} multiple choice</span>
          </div>
        </div>
        <div class="act">${status}<a class="btn ${att && att.status === 'done' ? '' : 'primary'}" href="#exam-${ex.n}">${label}</a></div>
      </li>`;
    }).join('');
    return `<div class="wrap">
      <header class="hero">
        <div class="kicker">World Literature I · Final exam practice</div>
        <h1>${EXAMS.length} exams, one study guide</h1>
        <p>Exams 1 to 6 ask the same ${QS.length} questions from your study guide, with the blanks exactly where they are on the page. Exam 1 is all multiple choice, and each exam after it takes more of the help away until you are typing every answer from memory. Exam 7 is a dates-only drill.</p>
        <div class="facts"><div><b>${QS.length}</b><span>questions</span></div><div><b>${BLANKS.length}</b><span>blanks to fill</span></div><div><b>${SECS.length}</b><span>sections</span></div></div>
      </header>
      <ol class="ladder">${rungs}</ol>
      <p class="foot-note">Progress and scores are saved in this browser only. Typed answers ignore capital letters, "the", punctuation and "B.C.", and exams 1 to 5 forgive a one-letter typo in longer words. Exam 6 does not.</p>
    </div>`;
  }

  function topbar(left, right) {
    return `<div class="topbar"><div class="in"><a class="btn quiet small" href="#home" aria-label="All exams">${ico.back}<span>All exams</span></a><div class="title">${left}</div>${right}</div></div>`;
  }

  function viewIntro(n) {
    const ex = EXAMS[n - 1], att = store.attempts[n], c = counts(ex);
    const rules = [
      ex.typed({ kind: 'y' }) ? 'Years, names and other typed blanks are fill-in boxes. Capital letters and punctuation do not matter.' : 'Every blank is multiple choice. Pick one option for each blank.',
      c.mc && c.typed ? `${c.mc} blanks stay multiple choice. The other ${c.typed} are typed.` : '',
      ex.only ? 'Only the dates are blanks. Names and other words in these questions are printed for you.' : '',
      ex.bank ? 'Each section has a word bank. Click a word to drop it into the blank you last used.' : '',
      ex.shuffle ? 'Questions appear in a random order, and there are no section hints.' : 'Questions follow the order of your study guide.',
      ex.strict ? 'Spelling must be exact. Capitals, articles and punctuation are still ignored.' : 'A one-letter typo in a longer word still counts as correct.',
      'Some blanks accept either order (for example "sinful and guilty"). Type them in whichever order you like.',
      'There is no time limit. Flag questions to come back to them, then submit when you are done.'
    ].filter(Boolean).map(r => `<li>${esc(r)}</li>`).join('');
    let btns;
    if (att && att.status === 'in') btns = `<button class="btn primary" data-act="resume">Resume exam</button><button class="btn" data-act="restart">Start over</button>`;
    else btns = `<button class="btn primary" data-act="start">Begin exam</button>`;
    return `<div class="wrap">${topbar(`Exam ${n} <span>· ${esc(ex.name)}</span>`, '')}
      <section class="intro"><div class="kicker">Exam ${n} of ${EXAMS.length}</div><h1>${esc(ex.name)}</h1><p class="lead">${esc(ex.blurb)}</p>
        <div class="spec"><div><b>${c.qs}</b><span>questions</span></div><div><b>${c.typed}</b><span>typed blanks</span></div><div><b>${c.mc}</b><span>multiple choice blanks</span></div><div><b>None</b><span>time limit</span></div></div>
        <ul class="rules">${rules}</ul><div class="btnrow">${btns}</div></section></div>`;
  }

  // question body (taking)
  function lineHtml(segs, q, att, ex, opts, review, gr) {
    return segs.map(s => {
      if (s.t === 'text') return esc(s.v);
      const b = s.b, val = att.answers[b.id] || '';
      if (!incl(ex, b)) return `<strong class="given">${esc(b.answers[0])}</strong>`;
      if (review) return reviewBlank(b, val, gr);
      if (isTyped(ex, b)) return `<input class="blank" type="text" id="b${b.id}" data-b="${b.id}" value="${esc(val)}" placeholder="${esc(b.ph ? b.ph + '…' : '')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${esc(q.blanks.length > 1 ? 'Blank ' + b.n : 'Answer')}">`;
      const num = q.blanks.length > 1 ? `<span class="bn">${b.n}</span>` : '';
      return `<span class="slot ${val ? 'filled' : ''}" data-slot="${b.id}">${num}<span class="sv">${val ? esc(val) : '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'}</span></span>`;
    }).join('');
  }

  function viewTake(n) {
    const ex = EXAMS[n - 1], att = store.attempts[n];
    const q = QBY[att.order[att.idx]], opts = optionsFor(n, att);
    const total = att.order.length;
    const mcBlanks = qBl(ex, q).filter(b => !isTyped(ex, b));
    const lines = q.lines.map(segs => {
      const html = lineHtml(segs, q, att, ex, opts, false);
      return `<p>${html}</p>`;
    }).join('');
    const choices = mcBlanks.map(b => {
      const L = opts[b.id], val = att.answers[b.id];
      const items = L.map((t, i) => `<label class="opt"><input type="radio" name="r${b.id}" data-b="${b.id}" data-t="${esc(t)}" ${val === t ? 'checked' : ''}><span class="letter">${String.fromCharCode(65 + i)}</span><span class="txt">${esc(t)}</span></label>`).join('');
      return `<fieldset><legend>${q.blanks.length > 1 ? 'Blank ' + b.n : 'Choose one'}</legend><div class="optgrid">${items}</div></fieldset>`;
    }).join('');
    const bank = ex.bank ? bankHtml(n, att, q) : '';
    const posLabel = att.idx + 1;
    const last = att.idx === total - 1;
    return `<div class="wrap">
      ${topbar(`Exam ${n} <span>· ${esc(ex.name)}</span>`, `<span class="timer">${ico.clock}<span id="timer">${fmtTime(att.elapsed)}</span></span><button class="btn quiet small only-narrow" data-act="toggleSide" aria-label="Question list">${ico.grid}</button><button class="btn primary small" data-act="submit">Submit</button>`)}
      <div class="exam">
        <main>
          ${bank}
          <article class="qcard">
            <div class="qhead"><span class="qn">Question ${posLabel}</span><span class="sec">${esc(q.sec.title)}</span>
              <button class="flagbtn" data-act="flag" aria-pressed="${att.flags[q.id] ? 'true' : 'false'}">${ico.flag}<span>${att.flags[q.id] ? 'Flagged' : 'Flag'}</span></button>
              <span class="pts">${qBl(ex, q).length} pt${qBl(ex, q).length > 1 ? 's' : ''}</span></div>
            <div class="qbody"><h2 class="prompt">${esc(q.prompt)}</h2><div class="lines">${lines}</div></div>
            ${choices ? `<div class="choices">${choices}</div>` : '<div style="height:18px"></div>'}
            <div class="qfoot"><button class="btn" data-act="prev" ${att.idx === 0 ? 'disabled' : ''}>${ico.left}Previous</button>
              ${last ? `<button class="btn primary" data-act="submit">Review and submit</button>` : `<button class="btn primary" data-act="next">Next${ico.right}</button>`}</div>
          </article>
        </main>
        <aside class="side ${navOpen ? 'open' : ''}" id="side" aria-label="Question list">${navHtml(n, att)}</aside>
      </div>
      ${route.modal ? modalHtml(n, att) : ''}
    </div>`;
  }

  function navHtml(n, att) {
    const ex = EXAMS[n - 1];
    const answered = att.order.filter(id => qStatus(QBY[id], att, ex) === 'done').length;
    let body = '';
    const btn = (qid, pos) => {
      const q = QBY[qid], st = qStatus(q, att, ex);
      return `<button class="nb ${st} ${pos === att.idx ? 'cur' : ''} ${att.flags[qid] ? 'flag' : ''}" data-go="${pos}" aria-label="Question ${pos + 1}${st === 'done' ? ', answered' : st === 'part' ? ', partly answered' : ''}${att.flags[qid] ? ', flagged' : ''}">${pos + 1}</button>`;
    };
    if (ex.shuffle) {
      body = `<div class="ngrid" style="margin-top:12px">${att.order.map((qid, pos) => btn(qid, pos)).join('')}</div>`;
    } else {
      SECS.forEach(s => {
        const items = att.order.map((qid, pos) => ({ qid, pos })).filter(x => QBY[x.qid].sec.id === s.id);
        if (!items.length) return;
        body += `<div class="nsec">${esc(s.title)}</div><div class="ngrid">${items.map(x => btn(x.qid, x.pos)).join('')}</div>`;
      });
    }
    return `<h3>Questions</h3><div class="prog"><span id="progtxt">${answered} of ${att.order.length} answered</span><div class="bar"><i id="progbar" style="width:${answered / att.order.length * 100}%"></i></div></div>${body}
      <div class="legend"><span><i class="d"></i>Answered</span><span><i class="p"></i>Partly</span><span><i></i>Empty</span><span><i class="f"></i>Flagged</span></div>`;
  }

  function bankHtml(n, att, q) {
    const sid = q.sec.id;
    const blanks = BLANKS.filter(b => QBY[b.q].sec.id === sid);
    const seen = new Set(), words = [];
    blanks.forEach(b => { const k = keyOf(b.answers[0]); if (!seen.has(k)) { seen.add(k); words.push(b.answers[0]); } });
    const rng = mulberry32(att.seed + sid.length * 17);
    const pool = [];
    blanks.forEach(b => b.dis.forEach(d => { const k = keyOf(d); if (!seen.has(k)) { seen.add(k); pool.push(d); } }));
    shuffled(pool, rng).slice(0, 6).forEach(d => words.push(d));
    words.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
    const used = new Set(blanks.map(b => keyOf(att.answers[b.id] || '')));
    return `<details class="bank" open><summary>Word bank <small>${esc(q.sec.title)} · ${words.length} words, a few are decoys</small></summary>
      <div class="chips">${words.map(w => `<button class="chip ${used.has(keyOf(w)) ? 'used' : ''}" data-chip="${esc(w)}">${esc(w)}</button>`).join('')}</div></details>`;
  }

  function modalHtml(n, att) {
    const ex = EXAMS[n - 1];
    const empty = att.order.filter(id => qStatus(QBY[id], att, ex) !== 'done').length;
    const flagged = Object.keys(att.flags).filter(k => att.flags[k]).length;
    const bits = [];
    if (empty) bits.push(`${empty} question${empty > 1 ? 's are' : ' is'} not fully answered`);
    if (flagged) bits.push(`${flagged} flagged`);
    return `<div class="scrim" data-act="closeModal"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><h2 id="mt">Submit Exam ${n}?</h2>
      <p>${bits.length ? bits.join(', ') + '. ' : 'Every question has an answer. '}You can retake the exam as many times as you like.</p>
      <div class="btnrow"><button class="btn primary" data-act="confirmSubmit">Submit exam</button><button class="btn" data-act="closeModal">Keep working</button></div></div></div>`;
  }

  // ---------- results ----------
  function noteFor(b) {
    if (b.answers[0] === '345' && b.answers.includes('354')) return 'Your answer key says 345. Historians date his birth to 354, so both are accepted here.';
    return '';
  }
  function reviewBlank(b, val, gr) {
    const ok = gr.per[b.id];
    const alts = b.answers.slice(1).filter(a => keyOf(a) !== keyOf(b.answers[0]) && a.length < 40);
    const keyTxt = esc(b.answers[0]) + (alts.length ? ` <em>also: ${esc(alts.slice(0, 3).join(', '))}</em>` : '');
    if (ok) {
      const own = gr.ovr[b.id];
      return `<span class="rb ok"><span class="u">${val ? esc(val) : esc(b.answers[0])}</span>${own ? `<button class="ovr" data-ovr="${b.id}" title="Undo">Marked correct · undo</button>` : ''}</span>`;
    }
    return `<span class="rb no"><span class="u ${val ? '' : 'none'}">${val ? esc(val) : 'no answer'}</span><span class="k">${keyTxt}</span>${val ? `<button class="ovr" data-ovr="${b.id}">Count as correct</button>` : ''}</span>`;
  }

  function reviewItems(att, g, ex, qids) {
    return qids.map(qid => {
      const pos = att.order.indexOf(qid);
      const q = QBY[qid], st = g.perQ[qid];
      if (filter === 'missed' && st === 'ok') return '';
      if (filter === 'flagged' && !att.flags[qid]) return '';
      const lines = q.lines.map(segs => `<p>${lineHtml(segs, q, att, ex, null, true, { per: g.per, ovr: att.ovr })}</p>`).join('');
      const notes = qBl(ex, q).map(noteFor).filter(Boolean);
      const okc = qBl(ex, q).filter(b => g.per[b.id]).length;
      return `<article class="rv ${st}"><div class="rh"><b>Question ${pos + 1}</b><span>${esc(q.sec.title)}</span><span class="tag">${okc} / ${qBl(ex, q).length}</span>${att.flags[qid] ? '<span>Flagged</span>' : ''}</div>
        <h3 class="prompt">${esc(q.prompt)}</h3><div class="lines">${lines}</div>${notes.map(t => `<p class="rnote">${esc(t)}</p>`).join('')}</article>`;
    }).join('');
  }

  function viewCheckpoint(n) {
    const ex = EXAMS[n - 1], att = store.attempts[n], sid = route.checkpoint;
    const sec = SECS.find(s => s.id === sid);
    const g = gradeAll(n, att), r = g.perSec[sid];
    const pct = Math.round(r.c / r.t * 100);
    const ringc = pct >= 75 ? 'var(--good)' : pct >= 60 ? 'var(--warn)' : 'var(--bad)';
    const qids = att.order.filter(id => QBY[id].sec.id === sid);
    const first = att.order.indexOf(qids[0]);
    const nextSec = att.order[route.afterIdx] ? QBY[att.order[route.afterIdx]].sec.title : '';
    const list = reviewItems(att, g, ex, qids);
    const seg = (k, l) => `<button data-filter="${k}" aria-pressed="${filter === k}">${l}</button>`;
    return `<div class="wrap">${topbar(`Exam ${n} <span>· ${esc(ex.name)} · section check</span>`, `<button class="btn primary small" data-act="cpContinue">Continue</button>`)}
      <section class="score" style="--pct:${pct};--ringc:${ringc}"><div class="ring"><div>${pct}%</div></div>
        <div><div class="kicker">Section complete</div><h1>${esc(sec.title)}</h1><div class="sub">${r.c} of ${r.t} blanks correct in this section. Your exam is not finished: nothing is submitted until the end.</div>
          <div class="btnrow"><button class="btn primary" data-act="cpContinue">${nextSec ? 'Continue to ' + esc(nextSec) : 'Continue'}${ico.right}</button><button class="btn" data-act="cpBack">Go back and change answers</button></div></div></section>
      <div class="filters"><h2>Your answers</h2><div class="seg">${seg('all', 'All')}${seg('missed', 'Missed')}</div></div>
      <div class="rv-list">${list}${list.trim() ? '' : '<div class="empty">Nothing missed in this section.</div>'}</div>
      <div class="btnrow" style="margin-top:20px"><button class="btn primary" data-act="cpContinue">${nextSec ? 'Continue to ' + esc(nextSec) : 'Continue'}${ico.right}</button></div></div>`;
  }

  function viewResults(n) {
    const ex = EXAMS[n - 1], att = store.attempts[n];
    const g = gradeAll(n, att);
    store.best[n] = Math.max(store.best[n] || 0, g.pct); saveSoon();
    const grade = g.pct >= 90 ? 'Excellent' : g.pct >= 75 ? 'Solid' : g.pct >= 60 ? 'Getting there' : 'Keep studying';
    const ringc = g.pct >= 75 ? 'var(--good)' : g.pct >= 60 ? 'var(--warn)' : 'var(--bad)';
    const next = n < EXAMS.length ? `<a class="btn ${g.pct >= 80 ? 'primary' : ''}" href="#exam-${n + 1}">Next: Exam ${n + 1}${ico.right}</a>` : '';
    const secs = SECS.filter(s => g.perSec[s.id].t > 0).map(s => {
      const r = g.perSec[s.id], p = Math.round(r.c / r.t * 100);
      return `<div class="secrow"><span>${esc(s.title)}</span><div class="bar"><i style="width:${p}%"></i></div><span class="v">${r.c}/${r.t}</span></div>`;
    }).join('');
    const list = reviewItems(att, g, ex, att.order);
    const nothing = !list.trim() ? '<div class="empty">Nothing to show here. Nice work.</div>' : '';
    const seg = (k, l) => `<button data-filter="${k}" aria-pressed="${filter === k}">${l}</button>`;
    return `<div class="wrap">${topbar(`Exam ${n} <span>· ${esc(ex.name)} · results</span>`, '')}
      <section class="score" style="--pct:${g.pct};--ringc:${ringc}"><div class="ring"><div>${g.pct}%</div></div>
        <div><h1>${grade}</h1><div class="sub">${g.correct} of ${g.total} blanks correct · ${fmtTime(att.elapsed)} on the clock</div>
          <div class="btnrow"><button class="btn primary" data-act="retake">Retake this exam</button>${next}<a class="btn" href="#home">All exams</a></div></div></section>
      <div class="secrows">${secs}</div>
      <div class="filters"><h2>Review</h2><div class="seg">${seg('all', 'All')}${seg('missed', 'Missed')}${seg('flagged', 'Flagged')}</div></div>
      <div class="rv-list">${list}${nothing}</div></div>`;
  }

  // ---------- timer ----------
  function startTimer(n) {
    const att = store.attempts[n];
    timerId = setInterval(() => {
      att.elapsed++;
      const t = document.getElementById('timer'); if (t) t.textContent = fmtTime(att.elapsed);
      if (att.elapsed % 5 === 0) save();
    }, 1000);
  }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; save(); } }

  // ---------- interactions ----------
  function refreshProgress(n, att) {
    const ex = EXAMS[n - 1];
    const answered = att.order.filter(id => qStatus(QBY[id], att, ex) === 'done').length;
    const pt = document.getElementById('progtxt'); if (pt) pt.textContent = answered + ' of ' + att.order.length + ' answered';
    const pb = document.getElementById('progbar'); if (pb) pb.style.width = (answered / att.order.length * 100) + '%';
    document.querySelectorAll('.nb').forEach(el => {
      const pos = +el.dataset.go, q = QBY[att.order[pos]], st = qStatus(q, att, ex);
      el.classList.toggle('done', st === 'done'); el.classList.toggle('part', st === 'part');
    });
    document.querySelectorAll('.chip').forEach(ch => {
      const k = keyOf(ch.dataset.chip);
      ch.classList.toggle('used', Object.values(att.answers).some(v => keyOf(v) === k));
    });
  }
  function setAnswer(n, att, id, val) {
    att.answers[id] = val; saveSoon(); refreshProgress(n, att);
  }
  function goTo(n, idx) {
    const att = store.attempts[n];
    att.idx = Math.max(0, Math.min(att.order.length - 1, idx)); navOpen = false; save(); render();
    window.scrollTo(0, 0);
    const first = root.querySelector('input.blank'); if (first) first.focus({ preventScroll: true });
  }

  root.addEventListener('input', e => {
    const el = e.target;
    if (el.classList.contains('blank')) autosize(el), setAnswer(route.n, store.attempts[route.n], +el.dataset.b, el.value);
  });
  root.addEventListener('change', e => {
    const el = e.target;
    if (el.matches('input[type=radio]')) {
      const id = +el.dataset.b;
      setAnswer(route.n, store.attempts[route.n], id, el.dataset.t);
      const slot = root.querySelector(`[data-slot="${id}"]`);
      if (slot) { slot.classList.add('filled'); slot.querySelector('.sv').textContent = el.dataset.t; }
    }
  });
  root.addEventListener('focusin', e => { if (e.target.classList && e.target.classList.contains('blank')) lastBlank = e.target; });
  function advance() {
    const nb = root.querySelector('[data-act=next]') || root.querySelector('.qfoot [data-act=submit]');
    if (nb) nb.click();
  }
  root.addEventListener('keydown', e => {
    if (route.screen !== 'exam' || route.mode !== 'take') return;
    const el = e.target;
    const onBtn = el.tagName === 'BUTTON' || el.tagName === 'A' || el.tagName === 'SUMMARY';
    if (e.key === 'Enter' && !onBtn && !route.modal) {
      e.preventDefault();
      if (route.checkpoint) { const c = root.querySelector('[data-act=cpContinue]'); if (c) c.click(); return; }
      const n = route.n, att = store.attempts[n], ex = EXAMS[n - 1], q = QBY[att.order[att.idx]];
      const open = qBl(ex, q).filter(b => (att.answers[b.id] || '').trim() === '');
      const isBlank = el.classList && el.classList.contains('blank');
      const here = isBlank ? +el.dataset.b : null;
      const others = open.filter(b => b.id !== here);
      if (others.length) {
        const nextTyped = others.map(b => document.getElementById('b' + b.id)).find(Boolean);
        if (nextTyped) nextTyped.focus();
        return;
      }
      if (!open.length) advance();
      return;
    }
    if (!(el.tagName === 'INPUT' && el.type === 'text') && !route.modal && !route.checkpoint) {
      const att = store.attempts[route.n];
      if (e.key === 'ArrowRight' && !(el.type === 'radio')) advance();
      else if (e.key === 'ArrowLeft' && !(el.type === 'radio')) goTo(route.n, att.idx - 1);
    }
  });

  root.addEventListener('click', e => {
    const t = e.target.closest('[data-act],[data-go],[data-chip],[data-ovr],[data-filter]');
    if (!t) return;
    if (t.classList.contains('scrim') && e.target !== t) return;
    const n = route.n, att = store.attempts[n];
    if (t.dataset.go != null) { goTo(n, +t.dataset.go); return; }
    if (t.dataset.filter) { filter = t.dataset.filter; render(); return; }
    if (t.dataset.ovr) { const id = +t.dataset.ovr; att.ovr[id] = !att.ovr[id]; if (!att.ovr[id]) delete att.ovr[id]; const y = window.scrollY; save(); render(); window.scrollTo(0, y); return; }
    if (t.dataset.chip) {
      let target = lastBlank && document.body.contains(lastBlank) ? lastBlank : null;
      if (!target) target = Array.from(root.querySelectorAll('input.blank')).find(i => !i.value) || root.querySelector('input.blank');
      if (target) { target.value = t.dataset.chip; autosize(target); setAnswer(n, att, +target.dataset.b, t.dataset.chip); target.focus(); }
      return;
    }
    switch (t.dataset.act) {
      case 'start': store.attempts[n] = newAttempt(n); store.tries[n] = (store.tries[n] || 0) + 1; save(); route.mode = 'take'; render(); { const f = root.querySelector('input.blank'); if (f) f.focus(); } break;
      case 'resume': route.mode = 'take'; render(); break;
      case 'restart': store.attempts[n] = newAttempt(n); store.tries[n] = (store.tries[n] || 0) + 1; save(); route.mode = 'take'; render(); break;
      case 'retake': store.attempts[n] = newAttempt(n); store.tries[n] = (store.tries[n] || 0) + 1; save(); route.mode = 'take'; window.scrollTo(0, 0); render(); break;
      case 'prev': goTo(n, att.idx - 1); break;
      case 'next': {
        const ex = EXAMS[n - 1], cur = QBY[att.order[att.idx]], nxt = QBY[att.order[att.idx + 1]];
        if (!ex.shuffle && nxt && nxt.sec.id !== cur.sec.id) { route.checkpoint = cur.sec.id; route.afterIdx = att.idx + 1; filter = 'all'; save(); render(); window.scrollTo(0, 0); }
        else goTo(n, att.idx + 1);
        break;
      }
      case 'cpContinue': { const i = route.afterIdx; route.checkpoint = null; filter = 'all'; goTo(n, i); break; }
      case 'cpBack': { const sid = route.checkpoint; route.checkpoint = null; filter = 'all'; goTo(n, att.order.findIndex(id => QBY[id].sec.id === sid)); break; }
      case 'flag': { const q = QBY[att.order[att.idx]]; att.flags[q.id] = !att.flags[q.id]; if (!att.flags[q.id]) delete att.flags[q.id]; save(); const b = root.querySelector('.flagbtn'); b.setAttribute('aria-pressed', !!att.flags[q.id]); b.querySelector('span').textContent = att.flags[q.id] ? 'Flagged' : 'Flag'; document.getElementById('side').innerHTML = navHtml(n, att); break; }
      case 'toggleSide': navOpen = !navOpen; document.getElementById('side').classList.toggle('open', navOpen); break;
      case 'submit': route.modal = true; render(); break;
      case 'closeModal': route.modal = false; render(); break;
      case 'confirmSubmit': route.modal = false; att.status = 'done'; save(); route.mode = 'results'; render(); window.scrollTo(0, 0); break;
    }
  });

  go();
})();
