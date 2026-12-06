// Shared helpers: sheet loading, CSV parsing, bin formatting.
window.Bins = (() => {
  const sheetId = () => {
    const m = String(window.BIN_SHEET || '').match(/\/d\/([a-zA-Z0-9_-]{20,})/) || String(window.BIN_SHEET || '').match(/^([a-zA-Z0-9_-]{20,})$/);
    return m ? m[1] : '';
  };
  const tab = () => window.BIN_TAB || 'Bins';
  const editUrl = row => `https://docs.google.com/spreadsheets/d/${sheetId()}/edit${row ? `#gid=0&range=A${row}` : ''}`;
  const pad = n => { n = String(n ?? '').trim(); return /^\d+(\.0+)?$/.test(n) ? String(parseInt(n, 10)).padStart(2, '0') : n.toUpperCase(); };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const items = s => String(s || '').split(/\n|;|,(?![^(]*\))/).map(x => x.trim()).filter(Boolean);
  const truthy = v => /^(true|yes|y|x|1)$/i.test(String(v || '').trim());

  function parseCSV(t) {
    const rows = []; let row = [], f = '', q = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) {
        if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++ } else q = false }
        else f += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = '' }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && t[i + 1] === '\n') i++;
        row.push(f); rows.push(row); row = []; f = '';
      } else f += c;
    }
    if (f !== '' || row.length) { row.push(f); rows.push(row) }
    return rows;
  }

  function toBins(rows) {
    if (!rows.length) return [];
    const h = rows[0].map(x => x.trim().toLowerCase());
    const col = (...names) => h.findIndex(x => names.some(n => x.startsWith(n)));
    const ci = { bin: col('bin', '#', 'number'), room: col('room', 'destination'), items: col('content', 'items'), fragile: col('fragile'), notes: col('note') };
    return rows.slice(1).map((r, i) => ({
      id: pad(r[ci.bin] ?? ''), room: (r[ci.room] ?? '').trim(), items: items(r[ci.items]),
      fragile: truthy(r[ci.fragile]), notes: (r[ci.notes] ?? '').trim(), row: i + 2
    })).filter(b => b.id);
  }

  const CACHE = 'binqr.cache.v2';
  async function load() {
    if (!sheetId()) throw new Error('nosheet');
    const url = `https://docs.google.com/spreadsheets/d/${sheetId()}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab())}&_=${Date.now()}`;
    try {
      const r = await fetch(url, { cache: 'no-store' });
      if (!r.ok) throw new Error('http ' + r.status);
      const txt = await r.text();
      if (/^\s*</.test(txt)) throw new Error('notshared');
      const bins = toBins(parseCSV(txt));
      try { localStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), bins })) } catch (e) {}
      return { bins, live: true };
    } catch (e) {
      let c; try { c = JSON.parse(localStorage.getItem(CACHE)) } catch (x) {}
      if (c && c.bins) return { bins: c.bins, live: false, at: c.at };
      throw e;
    }
  }

  const base = () => location.origin + location.pathname.replace(/[^/]*$/, '');
  return { sheetId, editUrl, pad, esc, load, base, parseCSV, toBins };
})();
