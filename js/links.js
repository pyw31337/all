/* 서비스 연결 현황 — lets/data/data_ledger/latest.json 을 페이지를 열 때 읽어 표시합니다. */
(() => {
  // design-guard: allow hub-link: 화면 링크가 아니라 허브 집계 데이터(latest.json)를 읽어 오는 주소
  const SRC = 'https://pyw31337.github.io/lets-sdk/data/data_ledger/latest.json';
  const TIMEOUT = 12000;
  const panel = document.getElementById('links-panel');
  if (!panel) return;
  const $ = (id) => document.getElementById(id);
  const NAMES = {
    news: '렛츠뉴스', law: '렛츠로', people: '렛츠피플', music: '렛츠뮤직', insu: '렛츠인슈',
    asset: '렛츠에셋', art: '렛츠아트', culture: '컬처플로우', metro: '렛츠메트로', camp: '렛츠캠핑',
    cctv: '렛츠뷰', calendar: '렛츠캘린더', cart: '렛츠카트', meat: '렛츠미트', hair: '렛츠헤어',
    pick: '렛츠픽', lets: '렛츠 허브', all: '포트폴리오'
  };
  const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
  const fmt = (n) => n.toLocaleString('ko-KR');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nameOf = (id, label, idx) => {
    if (NAMES[id]) return NAMES[id];
    if (label && label.includes('→')) { const p = label.split('→')[idx].trim(); if (p) return p; }
    return id || '—';
  };

  function setState(state, msg) {
    panel.dataset.state = state;
    panel.setAttribute('aria-busy', state === 'loading' ? 'true' : 'false');
    if (msg) $('links-status').textContent = msg;
    $('links-error').hidden = state !== 'error';
    $('links-body').hidden = !(state === 'ready' || state === 'empty');
  }

  function fmtTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const p = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d);
    const g = (t) => (p.find((x) => x.type === t) || {}).value || '';
    return g('year') + '. ' + g('month') + '. ' + g('day') + '. ' + g('hour') + ':' + g('minute');
  }

  // lets/scripts/gap_queue.py 의 TRACKED_EDGES 와 같은 대응
  const CROSS = {
    'news_storyline↔people': ['news', 'people', 'P0'],
    'insu_insurer↔asset_dart': ['insu', 'asset', 'P1'],
    'culture_cast↔people': ['culture', 'people', 'P1'],
    'culture_exhibition↔art_artist': ['culture', 'art', 'P1'],
    'culture_classic↔music_composer': ['culture', 'music', 'P1'],
    'culture_venue↔metro(800m)': ['culture', 'metro', 'P1'],
    'camp↔cctv(5km)': ['camp', 'cctv', 'P1']
  };

  function normalize(doc) {
    let edges = Array.isArray(doc && doc.edge_metrics) ? doc.edge_metrics.filter((e) => e && typeof e === 'object' && (e.from || e.to)) : [];
    // 원장 갱신 직후 edge_metrics가 없으면 같은 파일의 cross_links로 계산합니다.
    if (!edges.length && doc && doc.cross_links && typeof doc.cross_links === 'object' && !Array.isArray(doc.cross_links)) {
      edges = Object.keys(CROSS).flatMap((key) => {
        const c = doc.cross_links[key];
        if (!c || typeof c !== 'object' || Array.isArray(c)) return [];
        const [from, to, priority] = CROSS[key];
        const linked = isNum(c['연결']) ? c['연결'] : null;
        const target = isNum(c['대상']) ? c['대상'] : null;
        return [{ from, to, priority, linked_count: linked, target_count: target,
          link_coverage_pct: linked !== null && target !== null && target > 0 ? Math.round(linked / target * 1000) / 10 : null,
          unresolved_count: null }];
      });
    }
    return edges.map((e) => ({
      from: e.from, to: e.to, priority: e.priority || '',
      fromName: nameOf(e.from, e.label, 0), toName: nameOf(e.to, e.label, 1),
      pct: isNum(e.link_coverage_pct) ? e.link_coverage_pct : null,
      linked: isNum(e.linked_count) ? e.linked_count : null,
      target: isNum(e.target_count) ? e.target_count : null,
      unresolved: isNum(e.unresolved_count) ? e.unresolved_count : null
    }));
  }

  function renderGraph(edges) {
    const stage = $('links-graph');
    const names = {};
    const outDeg = {}, inDeg = {};
    edges.forEach((e) => {
      if (e.from) { names[e.from] = e.fromName; outDeg[e.from] = (outDeg[e.from] || 0) + 1; }
      if (e.to) { names[e.to] = e.toName; inDeg[e.to] = (inDeg[e.to] || 0) + 1; }
    });
    const ids = Object.keys(names);
    // 왼쪽: 기록을 보내는 서비스, 오른쪽: 기록을 받기만 하는 서비스
    const left = ids.filter((id) => outDeg[id]).sort((a, b) => (outDeg[b] - outDeg[a]) || ((inDeg[b] || 0) - (inDeg[a] || 0)));
    const right = ids.filter((id) => !outDeg[id]);
    const li = {}; left.forEach((id, i) => { li[id] = i; });
    const bary = (id) => { const src = edges.filter((e) => e.to === id && li[e.from] !== undefined).map((e) => li[e.from]); return src.length ? src.reduce((s, v) => s + v, 0) / src.length : 99; };
    right.sort((a, b) => bary(a) - bary(b));
    const W = stage.clientWidth || 320;
    const narrow = W < 560;
    const rowH = narrow ? 46 : 54;
    const padY = 22;
    const rows = Math.max(left.length, right.length, 1);
    const H = padY * 2 + rows * rowH;
    stage.style.height = H + 'px';
    const pos = {};
    const place = (arr, side) => {
      const span = rows * rowH;
      const offset = (span - arr.length * rowH) / 2;
      arr.forEach((id, i) => { pos[id] = { side, y: padY + offset + i * rowH + rowH / 2 }; });
    };
    place(left, 'L'); place(right, 'R');
    stage.innerHTML = '';
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<defs><marker id="links-ah" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="links__arrow" d="M0 0L10 5L0 10z"/></marker>' +
      '<marker id="links-ah-off" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="links__arrow links__arrow--off" d="M0 0L10 5L0 10z"/></marker></defs>';
    stage.appendChild(svg);
    const nodeEls = {};
    ids.forEach((id) => {
      const el = document.createElement('span');
      el.className = 'links__node';
      el.textContent = names[id];
      el.style.top = pos[id].y + 'px';
      if (pos[id].side === 'L') { el.style.left = '0px'; }
      else { el.style.right = '0px'; el.style.left = 'auto'; }
      stage.appendChild(el);
      nodeEls[id] = el;
    });
    const sr = stage.getBoundingClientRect();
    const box = {};
    ids.forEach((id) => { const r = nodeEls[id].getBoundingClientRect(); box[id] = { l: r.left - sr.left, r: r.right - sr.left, y: pos[id].y, side: pos[id].side }; });
    const pairSeen = {};
    edges.forEach((e) => {
      const a = box[e.from], b = box[e.to];
      if (!a || !b || e.from === e.to) return;
      const measured = e.pct !== null;
      const path = document.createElementNS(NS, 'path');
      let d;
      if (a.side !== b.side) {
        const fwd = a.side === 'L';
        const x1 = fwd ? a.r + 3 : a.l - 3, x2 = fwd ? b.l - 5 : b.r + 5;
        const key = [e.from, e.to].sort().join('|');
        const dup = pairSeen[key] ? 1 : 0; pairSeen[key] = 1;
        const off = dup ? 9 : 0;
        const cx = (x1 + x2) / 2;
        d = 'M' + x1.toFixed(1) + ' ' + (a.y - off).toFixed(1) + ' C' + cx.toFixed(1) + ' ' + (a.y - off).toFixed(1) + ' ' + cx.toFixed(1) + ' ' + (b.y - off).toFixed(1) + ' ' + x2.toFixed(1) + ' ' + (b.y - off).toFixed(1);
      } else {
        const x1 = a.side === 'L' ? a.l : a.r;
        const outward = a.side === 'L' ? -1 : 1;
        const depth = Math.min(narrow ? 22 : 64, 12 + Math.abs(a.y - b.y) * 0.22);
        const cxp = x1 + outward * depth;
        const dir = b.y > a.y ? 1 : -1;
        d = 'M' + x1.toFixed(1) + ' ' + (a.y + dir * 7).toFixed(1) + ' C' + cxp.toFixed(1) + ' ' + (a.y + dir * 7).toFixed(1) + ' ' + cxp.toFixed(1) + ' ' + (b.y - dir * 7).toFixed(1) + ' ' + x1.toFixed(1) + ' ' + (b.y - dir * 7).toFixed(1);
      }
      path.setAttribute('d', d);
      path.setAttribute('class', 'links__edge' + (measured ? '' : ' links__edge--off'));
      path.setAttribute('marker-end', measured ? 'url(#links-ah)' : 'url(#links-ah-off)');
      svg.appendChild(path);
    });
    stage.setAttribute('role', 'img');
    stage.setAttribute('aria-label', '서비스 연결 관계도: ' + edges.map((e) => e.fromName + '에서 ' + e.toName).join(', '));
  }

  let lastEdges = [];
  function render(doc) {
    const edges = normalize(doc);
    if (!edges.length) {
      lastEdges = [];
      setState('empty', '아직 집계된 연결 관계가 없습니다.');
      $('links-body').hidden = false;
      $('links-rate').textContent = '—';
      const emptyTotals = doc.gap_queue_summary && doc.gap_queue_summary.totals;
      const hasUn = emptyTotals && isNum(emptyTotals.unresolved_unique);
      $('links-unresolved').textContent = hasUn ? fmt(emptyTotals.unresolved_unique) + '건' : '—';
      $('links-edges').textContent = '—';
      $('links-rate-note').textContent = '';
      $('links-unresolved-note').textContent = hasUn ? '연결하지 못한 기록을 중복 없이 센 값' : '미해결 집계가 아직 없습니다.';
      $('links-edges-note').textContent = '';
      $('links-rows').innerHTML = '<tr><td colspan="4" class="links__muted">아직 집계된 연결 관계가 없습니다.</td></tr>';
      $('links-cards').innerHTML = '<li class="links__muted">아직 집계된 연결 관계가 없습니다.</li>';
      $('links-graph').innerHTML = '';
      const t = fmtTime(doc && doc.generated_at);
      $('links-updated').textContent = t ? '데이터 갱신 ' + t + ' (한국 시간)' : '';
      return;
    }
    lastEdges = edges;
    // 연결률: 연결 건수와 대상 건수가 모두 있고 대상이 1 이상인 관계만 합산
    const counted = edges.filter((e) => e.linked !== null && e.target !== null && e.target > 0);
    if (counted.length) {
      const L = counted.reduce((s, e) => s + e.linked, 0);
      const T = counted.reduce((s, e) => s + e.target, 0);
      $('links-rate').textContent = (L / T * 100).toFixed(1) + '%';
      $('links-rate-note').textContent = '연결 ' + fmt(L) + '건 / 대상 ' + fmt(T) + '건 · 측정된 관계 ' + counted.length + '개 기준';
    } else {
      $('links-rate').textContent = '—';
      $('links-rate-note').textContent = '아직 연결률을 측정한 관계가 없습니다.';
    }
    const gs = doc.gap_queue_summary && doc.gap_queue_summary.totals;
    let un = null, unNote = '';
    if (gs && isNum(gs.unresolved_unique)) { un = gs.unresolved_unique; unNote = '연결하지 못한 기록을 중복 없이 센 값'; }
    else if (edges.some((e) => e.unresolved !== null)) { un = edges.reduce((s, e) => s + (e.unresolved || 0), 0); unNote = '관계별 미해결 건수의 합'; }
    $('links-unresolved').textContent = un === null ? '—' : fmt(un) + '건';
    $('links-unresolved-note').textContent = un === null ? '미해결 집계가 아직 없습니다.' : unNote;
    const measured = edges.filter((e) => e.pct !== null).length;
    const nodes = new Set();
    edges.forEach((e) => { if (e.from) nodes.add(e.from); if (e.to) nodes.add(e.to); });
    $('links-edges').textContent = fmt(edges.length) + '개';
    $('links-edges-note').textContent = '서비스 ' + nodes.size + '곳 · 연결률 측정 ' + measured + '개';

    const pctText = (e) => e.pct !== null ? e.pct.toFixed(1) + '%' : '<span class="links__muted">측정 전</span>';
    const ltText = (e) => (e.linked !== null || e.target !== null) ? (e.linked !== null ? fmt(e.linked) : '—') + ' / ' + (e.target !== null ? fmt(e.target) : '—') : '<span class="links__muted">—</span>';
    const unText = (e) => e.unresolved !== null ? fmt(e.unresolved) + '건' : '—';
    $('links-rows').innerHTML = edges.map((e) => '<tr><th scope="row">' + (e.priority ? '<span class="links__pri">' + esc(e.priority) + '</span>' : '') + esc(e.fromName) + ' → ' + esc(e.toName) + '</th><td class="num">' + pctText(e) + '</td><td class="num">' + ltText(e) + '</td><td class="num">' + unText(e) + '</td></tr>').join('');
    $('links-cards').innerHTML = edges.map((e) => '<li><b>' + (e.priority ? '<span class="links__pri">' + esc(e.priority) + '</span>' : '') + esc(e.fromName) + ' → ' + esc(e.toName) + '</b><dl><div><dt>연결률</dt><dd>' + pctText(e) + '</dd></div><div><dt>연결 / 대상</dt><dd>' + ltText(e) + '</dd></div><div><dt>미해결</dt><dd>' + unText(e) + '</dd></div></dl></li>').join('');

    const t1 = fmtTime(doc.generated_at);
    const t2 = fmtTime(gs && doc.gap_queue_summary.generated_at);
    let up = t1 ? '데이터 갱신 ' + t1 + ' (한국 시간)' : '데이터 갱신 시각 정보 없음';
    if (t2 && t2 !== t1) up += ' · 미해결 집계 ' + t2;
    $('links-updated').textContent = up;
    setState('ready', '서비스 연결 현황을 불러왔습니다.');
    renderGraph(edges);
  }

  let ctrl = null;
  async function load() {
    setState('loading', '서비스 연결 현황을 불러오는 중입니다.');
    if (ctrl) ctrl.abort();
    ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
    try {
      const res = await fetch(SRC, { signal: ctrl.signal, cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const doc = await res.json();
      if (!doc || typeof doc !== 'object') throw new Error('형식 오류');
      render(doc);
    } catch (err) {
      const timeout = err && err.name === 'AbortError';
      $('links-error-msg').textContent = timeout
        ? '서비스 연결 현황을 불러오는 데 시간이 오래 걸리고 있습니다. 잠시 후 다시 시도해 주세요.'
        : '서비스 연결 현황을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
      setState('error', '서비스 연결 현황을 불러오지 못했습니다.');
    } finally {
      clearTimeout(timer);
    }
  }
  $('links-retry').addEventListener('click', () => { load().then(() => { if (panel.dataset.state !== 'error') $('links-rate').focus?.(); }); });
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (lastEdges.length && !$('links-body').hidden) renderGraph(lastEdges); }, 150); });
  load();
})();
