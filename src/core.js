// ---- parsing, option building and grading (shared by the page and the node checks) ----
function parseBank(bank) {
  let bid = 0;
  const questions = [], blanks = [];
  bank.forEach((q, qi) => {
    const Qo = { id: qi + 1, sec: q.sec, prompt: q.prompt, lines: [], blanks: [] };
    q.lines.forEach(line => {
      const segs = [];
      let last = 0, m;
      const re = /\{\{(.+?)\}\}/g;
      while ((m = re.exec(line))) {
        if (m.index > last) segs.push({ t: 'text', v: line.slice(last, m.index) });
        const parts = m[1].split('~');
        const b = {
          id: ++bid, q: Qo.id, n: Qo.blanks.length + 1,
          answers: parts[0].split('|').map(s => s.trim()).filter(Boolean),
          kind: (parts[1] || 't').trim(),
          dis: (parts[2] || '').split('|').map(s => s.trim()).filter(Boolean),
          group: null, gtype: null, ph: ''
        };
        const extra = (parts[3] || '').trim();
        if (extra.startsWith('g:')) { b.group = extra.slice(2); b.gtype = 'g'; }
        else if (extra.startsWith('s:')) { b.group = extra.slice(2); b.gtype = 's'; }
        else if (extra.startsWith('ph:')) b.ph = extra.slice(3);
        Qo.blanks.push(b); blanks.push(b);
        segs.push({ t: 'blank', b });
        last = m.index + m[0].length;
      }
      if (last < line.length) segs.push({ t: 'text', v: line.slice(last) });
      Qo.lines.push(segs);
    });
    questions.push(Qo);
  });
  return { questions, blanks };
}

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function shuffled(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function norm(s) {
  s = String(s == null ? '' : s).toLowerCase().replace(/[‘’]/g, "'");
  s = s.replace(/\b(\d+)(st|nd|rd|th)\b/g, '$1');
  s = s.replace(/\bb\.\s?c\.?|\ba\.\s?d\.?/g, ' ');
  s = s.replace(/[-\/]/g, ' ');
  s = s.replace(/[^a-z0-9: ]/g, '');
  s = s.replace(/\b(bc|ad)\b/g, ' ');
  s = s.replace(/\s+/g, ' ').trim();
  s = s.replace(/^(the|a|an) /, '');
  return s;
}
const keyOf = s => norm(s).replace(/ /g, '');

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = new Array(n + 1), cur = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}

function matches(b, resp, fuzzy) {
  const r = keyOf(resp);
  if (!r) return false;
  for (const ans of b.answers) {
    const a = keyOf(ans);
    if (r === a) return true;
    if (fuzzy && !/\d/.test(a) && a.length >= 6) {
      const tol = a.length >= 10 ? 2 : 1;
      if (Math.abs(r.length - a.length) <= tol && lev(r, a) <= tol) return true;
    }
  }
  return false;
}

// grade one question: returns { blankId: true/false }
function gradeQuestion(q, responses, fuzzyArg) {
  const res = {}, groups = {};
  const fuzzyFor = b => (typeof fuzzyArg === 'function' ? fuzzyArg(b) : !!fuzzyArg);
  q.blanks.forEach(b => {
    if (b.group && b.gtype === 'g') (groups[b.group] = groups[b.group] || []).push(b);
    else res[b.id] = matches(b, responses[b.id], fuzzyFor(b));
  });
  Object.values(groups).forEach(members => {
    const used = new Set();
    members.forEach(b => {
      const r = responses[b.id];
      const order = [b].concat(members.filter(m => m !== b));
      let hit = null;
      for (const m of order) { if (!used.has(m.id) && matches(m, r, fuzzyFor(b))) { hit = m; break; } }
      if (hit) { used.add(hit.id); res[b.id] = true; } else res[b.id] = false;
    });
  });
  return res;
}

function autoNumbers(n, rng) {
  const out = new Set();
  const mags = n < 30 ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30];
  let guard = 0;
  while (out.size < 3 && guard++ < 200) {
    const m = mags[Math.floor(rng() * mags.length)];
    const v = n + (rng() < 0.5 ? -m : m);
    if (v > 0 && v !== n) out.add(String(v));
  }
  return Array.from(out);
}

// option lists for multiple-choice blanks, deterministic for a seed
function buildOptions(parsed, seed) {
  const opts = {}, groupCache = {};
  parsed.questions.forEach(q => {
    q.blanks.forEach(b => {
      const rng = mulberry32(seed * 131 + b.id * 7919);
      if (b.group) {
        const gk = q.id + ':' + b.group;
        if (!groupCache[gk]) {
          const members = q.blanks.filter(x => x.group === b.group);
          const answers = members.map(m => m.answers[0]);
          const seen = new Set(members.flatMap(m => m.answers.map(keyOf)));
          const pool = [];
          members.forEach(m => m.dis.forEach(d => { if (!seen.has(keyOf(d))) { seen.add(keyOf(d)); pool.push(d); } }));
          const extra = shuffled(pool, rng).slice(0, 3);
          groupCache[gk] = shuffled(answers.concat(extra), rng);
        }
        opts[b.id] = groupCache[gk];
        return;
      }
      let dis = b.dis.slice();
      if ((b.kind === 'y' || b.kind === 'd') && dis.length < 3) {
        const n = parseInt(b.answers[0], 10);
        if (!isNaN(n)) dis = autoNumbers(n, rng);
      }
      const chosen = shuffled(dis, rng).slice(0, 3);
      opts[b.id] = shuffled([b.answers[0]].concat(chosen), rng);
    });
  });
  return opts;
}

const EXAMS = [
  { n: 1, name: 'Multiple choice', blurb: 'Every blank is a multiple-choice question. Start here to get the answers in front of your eyes.', typed: () => false },
  { n: 2, name: 'Years and names', blurb: 'Years, dates, numbers and proper names are typed in. Everything else stays multiple choice.', typed: k => k === 'y' || k === 'n' || k === 'd' },
  { n: 3, name: 'Names, years and terms', blurb: 'Single-word terms join the typed answers. Only the longer phrases are still multiple choice.', typed: k => k !== 'p' },
  { n: 4, name: 'Fill in with a word bank', blurb: 'Every blank is typed. Each section gives you a bank of answers (with a few decoys) to pull from.', typed: () => true, bank: true },
  { n: 5, name: 'Fill in, no help', blurb: 'Every blank is typed from memory, in the order of your study guide. Small typos are forgiven.', typed: () => true },
  { n: 6, name: 'Final exam', blurb: 'Every blank typed, questions shuffled, and spelling must be exact. This is as hard as it gets.', typed: () => true, shuffle: true, strict: true },
  { n: 7, name: 'Dates drill', blurb: 'Only the dates: every birth and death year, century and approximate date, typed from memory. Other words in these questions are shown for you.', typed: () => true, only: k => k === 'd' }
];
