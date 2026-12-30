const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement.style;

const fit = () => {
  let w = Math.min(document.documentElement.clientWidth || innerWidth, 520);
  const land = screen.orientation && screen.orientation.type.startsWith('landscape');
  if (land && innerHeight < 600) w = Math.min(w, Math.max(340, innerHeight * .9));
  root.setProperty('--u', w / 411 + 'px');
};
fit();
addEventListener('resize', fit);

/* SVG Icons */
const P = {
  menuopen: "M3 18h13v-2H3v2zm0-5h10v-2H3v2zm0-7v2h13V6H3zm18 9.59L17.41 12 21 8.41 19.59 7l-5 5 5 5L21 15.59z",
  search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
  note: "M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z",
  dots: "M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  sort: "M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z",
  prev: "M6 6h2v12H6zm3.5 6 8.5 6V6z",
  next: "M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z",
  play: "M8 5v14l11-7z",
  pause: "M6 19h4V5H6zm8-14v14h4V5z",
  home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
  eq: "M5 9h3v11H5zm5.5-5h3v16h-3zM16 13h3v7h-3z",
  dl: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2z",
  heart: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
  shuffle: "M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z",
  repeat: "M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z",
  back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
  plus: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
  folder: "M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z",
  list: "M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z",
  heart0: "M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z",
  volume: "M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
  vol1: "M7 9v6h4l5 5V4l-5 5H7zm9.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z",
  vol0: "M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z",
  queue: "M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z",
  close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  cc: "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM6 10h2v2H6v-2zm0 4h8v2H6v-2zm12 2h-2v-2h2v2zm0-4h-8v-2h8v2z",
  share: "M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z",
  info: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",
  gear: "M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58-1.92-3.32-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.8 2h-3.84l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96-1.92 3.32 2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58 1.92 3.32 2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54h3.84l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96 1.92-3.32-2.03-1.58zM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2z",
  speaker: "M17 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-5 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  pencil: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  alarm: "M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm4.2 12.2L11 13V8h1.5v4.2l4.5 2.7-.8 1.3zM7.9 3.4 6.6 1.9 2 5.7l1.3 1.5 4.6-3.8zM22 5.7l-4.6-3.8-1.3 1.5 4.6 3.8L22 5.7z",
  pin: "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z",
  link: "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4a3.1 3.1 0 0 1 0 6.2h-4V17h4a5 5 0 0 0 0-10z",
  trash: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
  cube: "M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.2L18.6 8 12 11.8 5.4 8 12 4.2zM5 9.7l6 3.4v6.7l-6-3.3V9.7zm14 0v6.8l-6 3.3v-6.7l6-3.4z",
  mic: "M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z",
  sliders: "M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",
  wave: "M7 18h2V6H7v12zm4 4h2V2h-2v20zm-8-8h2v-4H3v4zm12 4h2V6h-2v12zm4-8v4h2v-4h-2z",
  album: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  reset: "M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z",
  camera: "M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM9 2 7.17 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3.17L15 2H9zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
  expand: "M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z",
  collapse: "M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"
};

const ic = n => `<svg viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
$$('[data-ic]').forEach(e => { e.innerHTML = ic(e.dataset.ic); });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* Storage (IndexedDB, fails gracefully) */
const idb = new Promise(r => {
  setTimeout(() => r(null), 8000);
  try {
    const q = indexedDB.open('monolith', 1);
    q.onupgradeneeded = () => {
      q.result.createObjectStore('songs', { keyPath: 'id', autoIncrement: true });
      q.result.createObjectStore('kv');
    };
    q.onsuccess = () => r(q.result);
    q.onerror = () => r(null);
  } catch (e) { r(null); }
});

const db = async (s, m, f) => {
  try {
    const d = await idb;
    if (!d) return;
    return await new Promise(r => {
      const t = d.transaction(s, m);
      const q = f(t.objectStore(s));
      t.oncomplete = () => r(q && q.result);
      t.onerror = t.onabort = () => r();
    });
  } catch (e) {}
};

/* App State */
const sel = new Set();
let lpDone = false, lib = [], pls = [{ n: 'Liked Songs', ids: [] }], tab = 'songs', open = null;
let queue = [], cur = null, shuf = false, rep = false;
let accMode = 'wallpaper', cust = { h: 20, s: 40, b: 90 }, lastImg = null;
let lyr = null, lyi = -1, slT, slUnit = 'm', dynColors = true, showPVol = true;
let sortMode = 'new', qname = '', stats = {}, sc = ['like', 'lyrics'], lySz = 16, dts = 5, ltap = 0;
let seq = 0, tt, drawerOpen = false, drawerDragging = false;

const audio = new Audio();
audio.preload = 'metadata';

let online = null, resume = null;
const byId = id => online && online.id === id ? online : lib.find(t => t.id === id);
const savePl = () => db('kv', 'readwrite', s => s.put(pls, 'pl'));
const art = t => t && t.curl ? `<img src="${t.curl}" alt="">` : ic('note');

// Object URLs are valid only for the current page lifetime. Never trust one
// restored from IndexedDB or any other persisted record.
const liveObjectUrls = new Set();
function makeLocalUrl(blob) {
  if (!blob) return null;
  const url = URL.createObjectURL(blob);
  liveObjectUrls.add(url);
  return url;
}
function releaseLocalUrl(url) {
  if (!url) return;
  try { URL.revokeObjectURL(url); } catch (e) {}
  liveObjectUrls.delete(url);
}
function audioUrl(t) {
  if (t && t.online) return t.url;
  if (!t || !t.blob) throw new Error('Song audio data is missing');
  if (t.url && liveObjectUrls.has(t.url)) return t.url;
  t.url = makeLocalUrl(t.blob);
  return t.url;
}
const prep = t => {
  // Old versions persisted blob: URLs. They become invalid after reload.
  t.url = null;
  t.curl = t.cover ? makeLocalUrl(t.cover) : null;
};
function songRecord(t) {
  const saved = { ...t };
  delete saved.url;
  delete saved.curl;
  if (!saved.dur) delete saved.dur;
  return saved;
}

/* ID3v2 Tags + Cover Art */
const dec = b => new TextDecoder(['iso-8859-1', 'utf-16', 'utf-16be', 'utf-8'][b[0]] || 'utf-8')
  .decode(b.subarray(1)).replace(/\0/g, '').trim();

async function tags(f) {
  const o = {};
  try {
    const h = new Uint8Array(await f.slice(0, 10).arrayBuffer());
    if (String.fromCharCode(h[0], h[1], h[2]) !== 'ID3') return o;
    const sz = ((h[6] & 127) << 21) | ((h[7] & 127) << 14) | ((h[8] & 127) << 7) | (h[9] & 127);
    const v = h[3];
    const d = new Uint8Array(await f.slice(10, 10 + sz).arrayBuffer());
    let p = 0;
    while (p + 10 < d.length) {
      const id = String.fromCharCode(d[p], d[p + 1], d[p + 2], d[p + 3]);
      const n = v === 4
        ? ((d[p + 4] & 127) << 21) | ((d[p + 5] & 127) << 14) | ((d[p + 6] & 127) << 7) | (d[p + 7] & 127)
        : ((d[p + 4] << 24) | (d[p + 5] << 16) | (d[p + 6] << 8) | d[p + 7]) >>> 0;
      if (!n || !/^[A-Z0-9]{4}$/.test(id)) break;
      const b = d.subarray(p + 10, p + 10 + n);
      p += 10 + n;
      if (id === 'TIT2') o.title = dec(b);
      else if (id === 'TPE1') o.artist = dec(b);
      else if (id === 'TALB') o.album = dec(b);
      else if (id === 'APIC') {
        const e = b[0];
        let i = 1;
        while (b[i]) i++;
        const m = String.fromCharCode(...b.subarray(1, i));
        i += 2;
        if (e === 1 || e === 2) {
          while (!(b[i] === 0 && b[i + 1] === 0) && i < b.length) i += 2;
          i += 2;
        } else {
          while (b[i]) i++;
          i++;
        }
        o.cover = new Blob([b.subarray(i)], { type: m.includes('/') ? m : 'image/jpeg' });
      }
    }
  } catch (e) {}
  return o;
}

function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove('on'), 2800);
}

const durPending = new WeakSet();
function getDur(t) {
  if (t.dur > 0 || durPending.has(t)) return;
  durPending.add(t);
  const a = new Audio();
  a.preload = 'metadata';
  a.onloadedmetadata = () => {
    t.dur = isFinite(a.duration) ? a.duration : 0;
    a.removeAttribute('src');
    if (t.dur && lib.includes(t)) db('songs', 'readwrite', x => x.put(songRecord(t)));
  };
  try { a.src = audioUrl(t); } catch (e) {}
}

function updClearSub() {
  const el = $('#clrSub');
  if (el) {
    el.textContent = lib.length
      ? `Remove all ${lib.length} currently loaded song${lib.length === 1 ? '' : 's'} from the library`
      : 'No songs currently loaded';
  }
}

async function add(files) {
  files = [...files];
  if (!files.length) { toast('No file received - the picker may be blocked here'); return; }
  let ok = 0;
  for (const f of files) {
    if (!f.type.startsWith('audio') && !/\.(mp3|m4a|flac|wav|ogg|opus|aac|weba)$/i.test(f.name)) continue;
    try {
      const g = await tags(f);
      const p = (f.webkitRelativePath || '').split('/');
      const r = {
        id: Date.now() * 1000 + (seq++ % 1000),
        title: g.title || f.name.replace(/\.[^.]+$/, ''),
        artist: g.artist || '<unknown>',
        album: g.album || 'My Tracks',
        folder: p.length > 1 ? p[p.length - 2] : 'Downloads',
        blob: f,
        cover: g.cover,
        added: Date.now() + seq
      };
      prep(r);
      lib.push(r);
      ok++;
      getDur(r);
      // Persist the Blob, metadata and cover only. blob: URLs are runtime-only.
      const savedSong = songRecord(r);
      db('songs', 'readwrite', x => x.put(savedSong)).then(k => { if (k === undefined) toast('Storage is full or blocked: song will not survive a reload'); });
    } catch (e) {}
  }
  render();
  updClearSub();
  if (cur == null && lib.length) setCur(lib[0].id, false);
  toast(ok ? 'Added ' + ok + ' song' + (ok > 1 ? 's' : '') : 'No audio files found');
  return ok;
}

document.addEventListener('change', e => {
  if (e.target.classList.contains('addIn')) {
    const f = [...e.target.files];
    e.target.value = '';
    add(f);
  }
});

/* Remove All Currently Loaded Songs */
async function clearLoadedSongs() {
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  lib.forEach(t => {
    try {
      releaseLocalUrl(t.url);
      releaseLocalUrl(t.curl);
    } catch (e) {}
  });
  lib = [];
  queue = [];
  cur = null;
  qname = '';
  sel.clear();
  open = null;
  stats = {};
  pls.forEach(p => { p.ids = []; });
  await db('songs', 'readwrite', s => s.clear());
  await savePl();
  await db('kv', 'readwrite', s => s.put(stats, 'st'));
  $('#bf').style.flexGrow = 0;
  $('#br').style.flexGrow = 1;
  $('#sa').style.flexGrow = 0;
  $('#sb').style.flexGrow = 1;
  $('#tc').textContent = '0:00';
  $('#td').textContent = '0:00';
  closeLyrics();
  clearPlayerTheme();
  ui();
  render();
  updClearSub();
  toast('Removed all loaded songs');
}

/* Bottom Sheets */
const shEl = $('#sheet'), shIn = shEl.firstElementChild;
shEl.onclick = e => { if (e.target === shEl) shEl.classList.remove('on'); };

function sheet(items, title) {
  shIn.innerHTML = (title ? `<div class="sh">${esc(title)}</div>` : '') +
    items.map((x, i) => x.file
      ? `<label class="i">${x.l}<input type="file" ${x.file} data-fk="${i}"></label>`
      : `<button class="i" data-k="${i}">${x.l}</button>`
    ).join('');
  $$('#sheet [data-k]').forEach(b => {
    b.onclick = () => { shEl.classList.remove('on'); items[b.dataset.k].f(); };
  });
  $$('#sheet [data-fk]').forEach(i => {
    i.onchange = () => { const f = [...i.files]; shEl.classList.remove('on'); items[i.dataset.fk].f(f); };
  });
  shEl.classList.add('on');
}

function ask(t, cb) {
  shIn.innerHTML = `<div class="sh">${t}</div><div class="ask"><input id="ai" placeholder="Name" maxlength="40"><button class="btn" id="ao">Create</button></div>`;
  shEl.classList.add('on');
  const go = () => {
    const v = $('#ai').value.trim();
    if (v) { shEl.classList.remove('on'); cb(v); }
  };
  $('#ao').onclick = go;
  $('#ai').onkeydown = e => e.key === 'Enter' && go();
  setTimeout(() => $('#ai').focus(), 60);
}

function toggleFav(id) {
  const a = pls[0].ids, i = a.indexOf(id);
  i < 0 ? a.push(id) : a.splice(i, 1);
  savePl();
  ui();
  render();
}

function del(id) {
  const was = cur === id;
  const old = byId(id);
  if (old) {
    try {
      releaseLocalUrl(old.url);
      releaseLocalUrl(old.curl);
    } catch (e) {}
  }
  lib = lib.filter(t => t.id !== id);
  pls.forEach(p => { p.ids = p.ids.filter(x => x !== id); });
  queue = queue.filter(x => x !== id);
  sel.delete(id);
  db('songs', 'readwrite', s => s.delete(id));
  savePl();
  if (was) {
    audio.pause();
    audio.removeAttribute('src');
    cur = null;
    lib.length ? setCur(lib[0].id, false) : (clearPlayerTheme(), ui());
  }
  render();
  updClearSub();
}

/* Sorting, Virtual Playlists & Collections */
const SORTS = [
  ['new', 'Newest first'],
  ['old', 'Oldest first'],
  ['az', 'A to Z'],
  ['za', 'Z to A'],
  ['big', 'Size: largest'],
  ['small', 'Size: smallest'],
  ['long', 'Duration: longest'],
  ['short', 'Duration: shortest']
];

const VP = {
  ra: () => ({ n: 'Recently Added', ids: [...lib].sort((a, b) => b.added - a.added).map(t => t.id) }),
  ls: () => pls[0],
  mp: () => ({ n: 'Most Played', ids: Object.keys(stats).filter(i => byId(+i) && stats[i].p > 0).sort((a, b) => stats[b].p - stats[a].p).map(Number) }),
  rp: () => ({ n: 'Recently Played', ids: Object.keys(stats).filter(i => byId(+i)).sort((a, b) => stats[b].l - stats[a].l).map(Number) })
};

const getPl = k => VP[k] ? VP[k]() : pls[+k];
const colT = (t, k) => t === 'p' ? getPl(k).ids.map(byId).filter(Boolean) : lib.filter(x => x[{ a: 'album', f: 'folder', r: 'artist' }[t]] === k);
const tm = t => ({ new: -t.added, old: t.added, big: -t.blob.size, small: t.blob.size, long: -(t.dur || 0), short: t.dur || 0 })[sortMode];
const sortT = a => [...a].sort((x, y) => sortMode === 'az' ? x.title.localeCompare(y.title) : sortMode === 'za' ? y.title.localeCompare(x.title) : tm(x) - tm(y));
const mG = a => {
  const q = f => a.reduce((n, t) => n + f(t), 0);
  return {
    new: -Math.max(...a.map(t => t.added)),
    old: Math.min(...a.map(t => t.added)),
    big: -q(t => t.blob.size),
    small: q(t => t.blob.size),
    long: -q(t => t.dur || 0),
    short: q(t => t.dur || 0)
  }[sortMode];
};
const sortG = g => Object.keys(g).sort((x, y) => sortMode === 'az' ? x.localeCompare(y) : sortMode === 'za' ? y.localeCompare(x) : mG(g[x]) - mG(g[y]));

/* Popup Menus */
function popMenu(a, items, selIdx) {
  const p = $('#pop');
  p.innerHTML = items.map((x, i) => `<button data-i="${i}">${x.i ? ic(x.i) : ''}<span>${x.l}</span>${selIdx === i ? '<u></u>' : ''}</button>`).join('');
  p.classList.add('on');
  $('#pscr').classList.add('on');
  const r = a.getBoundingClientRect(), h = p.offsetHeight, w = p.offsetWidth;
  let top = r.bottom + 4;
  if (top + h > innerHeight - 8) top = Math.max(8, r.top - h - 4);
  p.style.top = top + 'px';
  p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w + 10)) + 'px';
  p.onclick = e => {
    const b = e.target.closest('[data-i]');
    if (!b) return;
    closePop();
    items[b.dataset.i].f();
  };
}
const closePop = () => { $('#pop').classList.remove('on'); $('#pscr').classList.remove('on'); };
$('#pscr').onclick = closePop;

$('#sort').onclick = () => popMenu(
  $('#sort'),
  SORTS.map(([k, l]) => ({ l, f: () => { sortMode = k; render(); } })),
  SORTS.findIndex(x => x[0] === sortMode)
);

function trackMenu(id, a) {
  const fv = pls[0].ids.includes(id);
  const it = [
    { l: fv ? 'Unlike song' : 'Like song', i: fv ? 'heart' : 'heart0', f: () => toggleFav(id) },
    { l: 'Add to playlist', i: 'plus', f: () => addPl([id]) }
  ];
  if (open && open.t === 'p' && !VP[open.k] && open.k > 0) {
    it.push({ l: 'Remove from playlist', i: 'trash', f: () => { const p = pls[+open.k]; p.ids = p.ids.filter(x => x !== id); savePl(); render(); } });
  } else {
    it.push({
      l: 'Play next', i: 'next', f: () => {
        if (id === cur) return toast('Already playing');
        if (!queue.includes(cur)) queue = lib.map(x => x.id);
        queue = queue.filter(x => x !== id);
        queue.splice(queue.indexOf(cur) + 1, 0, id);
        toast('Playing next');
      }
    });
  }
  it.push(
    { l: 'Share', i: 'share', f: () => shareIds([id]) },
    { l: 'File information', i: 'info', f: () => info(id) },
    { l: 'Delete from library', i: 'trash', f: () => del(id) }
  );
  popMenu(a, it);
}

function playCol(t, k) {
  const a = colT(t, k);
  if (a.length) {
    qname = t === 'p' ? getPl(k).n : k;
    queue = a.map(x => x.id);
    setCur(a[0].id, true);
  }
}

function nextCol(t, k) {
  const ids = colT(t, k).map(x => x.id).filter(i => i !== cur);
  if (!queue.includes(cur)) queue = lib.map(x => x.id);
  queue = queue.filter(i => !ids.includes(i));
  queue.splice(queue.indexOf(cur) + 1, 0, ...ids);
  toast('Playing next');
}

/* Mosaic Helpers & List Rendering */
function mosArr(a) {
  const u = [], seen = new Set();
  for (const t of a) {
    if (t.curl && !seen.has(t.curl)) { seen.add(t.curl); u.push(t); }
    if (u.length === 4) break;
  }
  return u;
}
function mosH(a) {
  const u = mosArr(a);
  while (u.length < 4) u.push(null);
  return '<div class="mos">' + u.map(t => `<div>${t ? art(t) : ic('note')}</div>`).join('') + '</div>';
}
function miniMos(a, fallback) {
  const u = mosArr(a);
  if (u.length >= 2) {
    while (u.length < 4) u.push(null);
    return `<div class="art mos4">${u.map(t => `<span>${t ? art(t) : ic('note')}</span>`).join('')}</div>`;
  }
  return `<div class="art">${u[0] ? art(u[0]) : ic(fallback || 'note')}</div>`;
}
const fmtD = q => {
  q = Math.round(q);
  const h = Math.floor(q / 3600), m = Math.floor(q % 3600 / 60);
  return h ? h + 'h ' + m + 'm' : m + 'm';
};

const selBar = () => `<div class="selbar"><b>Selected ${sel.size}</b><button data-sa="add">${ic('plus')}</button><button data-sa="share">${ic('share')}</button><button data-sa="info">${ic('info')}</button><button data-sa="x">${ic('close')}</button></div>`;
const rowH = t => `<div class="row${t.id === cur ? ' on' : ''}${sel.has(t.id) ? ' sel' : ''}" data-id="${t.id}"><div class="art">${art(t)}</div><div class="meta"><div class="t">${esc(t.title)}</div><div class="s">${esc(t.artist)} \u2022 ${esc(t.album)}</div></div><button class="dots" data-m="${t.id}" aria-label="More">${ic('dots')}</button></div>`;
const colH = (a, n, k, key) => {
  const c = a.find(t => t.curl);
  return `<div class="row" data-open="${k}|${encodeURIComponent(key)}"><div class="art">${c ? art(c) : ic(k === 'f' ? 'folder' : 'note')}</div><div class="meta"><div class="t">${esc(n)}</div><div class="s">${a.length} song${a.length === 1 ? '' : 's'}</div></div><button class="dots" data-gm="${k}|${encodeURIComponent(key)}" aria-label="More">${ic('dots')}</button></div>`;
};
const emptyH = () => `<div class="empty">${lib.length ? 'Nothing here yet.' : 'No songs yet.<br><br><label class="btn">Add songs<input type="file" accept="audio/*" multiple class="addIn"></label>'}</div>`;

function render() {
  const q = $('#q').value.toLowerCase(), el = $('#list');
  let h = '', ids = [];
  const R = a => { ids = a.map(t => t.id); return a.length ? a.map(rowH).join('') : emptyH(); };
  const F = a => a.filter(t => (t.title + t.artist + t.album).toLowerCase().includes(q));

  if (open) {
    const nm = open.t === 'p' ? getPl(open.k).n : open.k;
    const a = colT(open.t, open.k);
    h = `<div class="phd"><button data-back>${ic('back')}</button><b>${{ p: 'Playlist', a: 'Album', f: 'Folder', r: 'Artist' }[open.t]}</b>${open.t === 'p' && !VP[open.k] && open.k > 0 ? `<button data-ren>${ic('pencil')}</button>` : ''}</div>` +
      `<div class="pinf">${mosH(a)}<div class="pmeta"><div class="pn">${esc(nm)}</div><div class="ps2">${a.length} song${a.length === 1 ? '' : 's'}${a.some(t => t.dur) ? ' \u00b7 ' + fmtD(a.reduce((n, t) => n + (t.dur || 0), 0)) : ''}</div></div></div>` +
      `<div class="pbtns"><button class="pplay" data-playall>${ic('play')}Play</button><button class="pshuf" data-shufall>${ic('shuffle')}Shuffle</button></div><div class="hint">Hold to select</div>` +
      R(sortT(F(a)));
  } else if (tab === 'songs') {
    h = R(sortT(F(lib)));
  } else if (tab === 'playlists') {
    const row = (k, p) => {
      const a = p.ids.map(byId).filter(Boolean);
      const thumb = k === 'ls' ? `<div class="art">${ic('heart')}</div>` : miniMos(a, 'note');
      return `<div class="row" data-pl="${k}">${thumb}<div class="meta"><div class="t">${esc(p.n)}</div><div class="s">${a.length} song${a.length === 1 ? '' : 's'}</div></div><button class="dots" data-gm="p|${k}" aria-label="More">${ic('dots')}</button></div>`;
    };
    h = `<div class="row" data-new><div class="art">${ic('plus')}</div><div class="meta"><div class="t">New Playlist</div></div></div>` +
      ['ra', 'ls', 'mp', 'rp'].map(k => row(k, VP[k]())).join('') +
      pls.slice(1).map((p, i) => row(String(i + 1), p)).join('');
  } else {
    const key = { albums: 'album', folders: 'folder', artists: 'artist' }[tab];
    const tk = { albums: 'a', folders: 'f', artists: 'r' }[tab];
    const g = {};
    lib.forEach(t => (g[t[key]] = g[t[key]] || []).push(t));
    h = sortG(g).filter(n => n.toLowerCase().includes(q)).map(n => colH(g[n], n, tk, n)).join('') || emptyH();
  }

  if (sel.size) h = selBar() + h;
  el.innerHTML = h;
  el._ids = ids;
  if ($('#v-home').classList.contains('on')) $('#head').style.display = open ? 'none' : '';
  requestAnimationFrame(sbUpd);
}

function clk2(e) {
  const g = s => e.target.closest(s);
  let x;
  if (x = g('[data-sa]')) {
    const a = x.dataset.sa, ids = [...sel];
    if (a === 'x') { sel.clear(); return render(); }
    if (a === 'add') return addPl(ids);
    if (a === 'share') return shareIds(ids);
    return toast(ids.length + ' songs \u00b7 ' + (ids.reduce((n, i) => n + byId(i).blob.size, 0) / 1048576).toFixed(1) + ' MB');
  }
  if (x = g('[data-m]')) return trackMenu(+x.dataset.m, x);
  if (x = g('[data-gm]')) {
    const [t, k] = x.dataset.gm.split('|'), key = t === 'p' ? k : decodeURIComponent(k);
    return popMenu(x, [
      { l: 'Play playlist', i: 'play', f: () => playCol(t, key) },
      { l: 'Play next', i: 'next', f: () => nextCol(t, key) }
    ]);
  }
  if (g('[data-back]')) { open = null; sel.clear(); return render(); }
  if (g('[data-del]')) { pls.splice(+open.k, 1); savePl(); open = null; return render(); }
  if (g('[data-new]')) return ask('Create playlist', n => { pls.push({ n, ids: [] }); savePl(); render(); });
  if (x = g('[data-pl]')) { open = { t: 'p', k: x.dataset.pl }; return render(); }
  if (x = g('[data-open]')) { const [t, k] = x.dataset.open.split('|'); open = { t, k: decodeURIComponent(k) }; return render(); }
  if (g('[data-playall]')) return playCol(open.t, open.k);
  if (g('[data-shufall]')) {
    const a = colT(open.t, open.k);
    if (!a.length) return;
    const ids = a.map(t => t.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.random() * (i + 1) | 0;
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    qname = open.t === 'p' ? getPl(open.k).n : open.k;
    queue = ids;
    return setCur(ids[0], true);
  }
  if (g('[data-ren]')) {
    return sheet([
      { l: 'Rename', f: () => { ask('Rename playlist', n => { pls[+open.k].n = n; savePl(); render(); }); $('#ao').textContent = 'Save'; } },
      { l: 'Delete playlist', f: () => { pls.splice(+open.k, 1); savePl(); open = null; render(); } }
    ]);
  }
  if (x = g('[data-id]')) {
    const id = +x.dataset.id;
    if (lpDone) { lpDone = false; return; }
    if (sel.size) { sel.has(id) ? sel.delete(id) : sel.add(id); return render(); }
    qname = open ? (open.t === 'p' ? getPl(open.k).n : open.k) : '';
    queue = this._ids.slice();
    setCur(id, true);
  }
}

$('#list').onclick = $('#dlist').onclick = clk2;
$('#q').oninput = render;

let lp;
const lst = $('#list');
lst.addEventListener('pointerdown', e => {
  lpDone = false;
  const r = e.target.closest('[data-id]');
  if (!r || e.target.closest('[data-m]')) return;
  lp = setTimeout(() => {
    lpDone = true;
    sel.add(+r.dataset.id);
    navigator.vibrate && navigator.vibrate(15);
    render();
  }, 450);
});
['pointerup', 'pointercancel', 'pointerleave'].forEach(v => lst.addEventListener(v, () => clearTimeout(lp)));

async function shareIds(ids) {
  const fs = ids.map(byId).filter(Boolean).map(t => new File(
    [t.blob],
    t.title + '.' + ((t.blob.name || '').split('.').pop() || 'mp3'),
    { type: t.blob.type || 'audio/mpeg' }
  ));
  try {
    if (navigator.canShare && navigator.canShare({ files: fs })) await navigator.share({ files: fs });
    else toast('Sharing files is not supported here');
  } catch (e) {}
}

function info(id) {
  const t = byId(id);
  if (!t) return;
  const r = [
    ['Title', t.title],
    ['Artist', t.artist],
    ['Album', t.album],
    ['Folder', t.folder],
    ['Size', (t.blob.size / 1048576).toFixed(1) + ' MB'],
    ['Type', t.blob.type || 'audio']
  ];
  shIn.innerHTML = '<div class="sh">File information</div>' +
    r.map(x => `<div class="inf"><span>${x[0]}</span><b>${esc(x[1])}</b></div>`).join('');
  shEl.classList.add('on');
}

function addPl(ids) {
  sheet(
    pls.map(p => ({
      l: esc(p.n),
      f: () => {
        ids.forEach(i => { if (!p.ids.includes(i)) p.ids.push(i); });
        savePl();
        render();
        toast('Added to ' + p.n);
      }
    })).concat([{
      l: '+ New playlist',
      f: () => ask('Create playlist', n => { pls.push({ n, ids: ids.slice() }); savePl(); render(); })
    }]),
    'Add to playlist'
  );
}

/* Playback */
function setCur(id, go) {
  const t = byId(id);
  if (!t) return;
  if (!t.online) { online = null; resume = null; }
  audio.crossOrigin = 'anonymous';
  cur = id;
  try {
    audio.src = audioUrl(t);
  } catch (error) {
    console.error('MONOLITH could not create a playable URL for this song:', error);
    toast('Song file is missing from the library. Re-add the original audio file.');
    return;
  }
  ui();
  render();
  if (go) start();
}

function start() {
  if (G.ok || processingWanted()) ensureAudioContext();
  audio.muted = false;
  const play = audio.play();
  if (play && typeof play.catch === 'function') {
    play.catch(e => {
      if (e && e.name === 'NotAllowedError') toast('Tap play again to start audio');
      else if (e && e.name !== 'AbortError') toast('Playback could not start');
    });
  }
}

function step(d) {
  if (online && cur === online.id) return goBack();
  if (!queue.includes(cur)) queue = lib.map(t => t.id);
  if (!queue.length) return;
  let i = queue.indexOf(cur);
  if (shuf && d > 0 && queue.length > 1) {
    let j;
    do j = Math.random() * queue.length | 0;
    while (j === i);
    i = j;
  } else {
    i = (i + d + queue.length) % queue.length;
  }
  setCur(queue[i], true);
}

$$('.ppb').forEach(b => { b.onclick = e => { e.stopPropagation(); if (cur != null) audio.paused ? start() : audio.pause(); }; });
$$('.nx').forEach(b => { b.onclick = e => { e.stopPropagation(); step(1); }; });
$$('.pv').forEach(b => { b.onclick = e => { e.stopPropagation(); audio.currentTime > 3 ? audio.currentTime = 0 : step(-1); }; });

const icons = () => $$('.ppb').forEach(b => { b.innerHTML = ic(audio.paused ? 'play' : 'pause'); });
audio.onplay = audio.onpause = icons;
icons();
audio.onended = () => rep ? (audio.currentTime = 0, start()) : step(1);

/* Online songs play in the main player, then hand back to what was playing before */
function playOnline(t) {
  if (online && cur === online.id && online.url === t.play) return audio.paused ? start() : audio.pause();
  if (!online || cur !== online.id) resume = cur == null ? null : { id: cur, time: audio.currentTime, queue: [...queue], playing: !audio.paused };
  online = { id: -Date.now(), online: true, title: t.title, artist: t.artist, album: t.source, url: t.play, curl: t.art, added: Date.now() };
  setCur(online.id, true);
}
function goBack() {
  const r = resume;
  resume = null;
  if (!r || !byId(r.id)) { audio.pause(); audio.currentTime = 0; return; }
  queue = r.queue;
  setCur(r.id, false);
  audio.addEventListener('loadedmetadata', () => { if (cur === r.id) audio.currentTime = r.time; }, { once: true });
  start();
}
audio.onerror = () => {
  if (!audio.currentSrc) return;
  if (online && cur === online.id) {
    // Some hosts refuse cross-origin reads. Play them plainly, only while effects are not built.
    if (audio.crossOrigin && !G.ok && !processingWanted()) { audio.removeAttribute('crossorigin'); audio.src = online.url; return start(); }
    toast('This song cannot stream with effects. Download it to play it.');
    return goBack();
  }
  const mediaError = audio.error;
  console.error('MONOLITH audio source failed:', {
    code: mediaError ? mediaError.code : null,
    message: mediaError ? mediaError.message : '',
    currentSrc: audio.currentSrc,
    networkState: audio.networkState,
    readyState: audio.readyState
  });
  toast('Could not play this audio file. Check the Console for details.');
};
audio.addEventListener('loadstart', () => { audio._c = false; });
audio.addEventListener('play', () => {
  if (audio._c || cur == null) return;
  audio._c = true;
  const z = stats[cur] || (stats[cur] = { p: 0, l: 0 });
  z.p++;
  z.l = Date.now();
  db('kv', 'readwrite', x => x.put(stats, 'st'));
});

const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
let seeking = false;

audio.ontimeupdate = audio.onloadedmetadata = () => {
  lyrSync();
  const p = audio.duration ? audio.currentTime / audio.duration : 0;
  $('#bf').style.flexGrow = p;
  $('#br').style.flexGrow = Math.max(1 - p, .0001);
  if (!seeking) {
    $('#sa').style.flexGrow = p;
    $('#sb').style.flexGrow = Math.max(1 - p, .0001);
  }
  $('#tc').textContent = fmt(audio.currentTime);
  $('#td').textContent = fmt(audio.duration);
};

const sk = $('#sk');
const seekTo = e => {
  const r = sk.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  $('#sa').style.flexGrow = p;
  $('#sb').style.flexGrow = Math.max(1 - p, .0001);
  if (audio.duration) audio.currentTime = p * audio.duration;
};
sk.onpointerdown = e => { seeking = true; try { sk.setPointerCapture(e.pointerId); } catch (x) {} seekTo(e); };
sk.onpointermove = e => { if (seeking) seekTo(e); };
sk.onpointerup = sk.onpointercancel = () => { seeking = false; };

$('#bar').onclick = e => {
  const r = e.currentTarget.getBoundingClientRect();
  audio.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * (audio.duration || 0);
};
$('#shuf').onclick = e => { shuf = !shuf; e.currentTarget.classList.toggle('act', shuf); };
$('#rep').onclick = e => { rep = !rep; e.currentTarget.classList.toggle('act', rep); };

const showQueue = () => {
  const q = queue.length ? queue : lib.map(t => t.id);
  sheet(q.map(byId).filter(Boolean).map(t => ({
    l: (t.id === cur ? '\u25B6 ' : '') + esc(t.title),
    f: () => setCur(t.id, true)
  })), 'Up next');
};

if ('mediaSession' in navigator) {
  const m = navigator.mediaSession;
  [['play', () => start()], ['pause', () => audio.pause()], ['previoustrack', () => step(-1)], ['nexttrack', () => step(1)]].forEach(([a, f]) => {
    try { m.setActionHandler(a, f); } catch (e) {}
  });
}

/* Global App Wallpaper + Accent (NEVER touched by Player album art!) */
function hueOf(img) {
  const c = document.createElement('canvas');
  c.width = c.height = 48;
  const x = c.getContext('2d');
  x.drawImage(img, 0, 0, 48, 48);
  let d;
  try { d = x.getImageData(0, 0, 48, 48).data; } catch (e) { return null; }
  const bins = Array.from({ length: 12 }, () => ({ w: 0, s: 0, sx: 0, sy: 0 }));
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, df = mx - mn;
    if (df < .08 || l < .12 || l > .92) continue;
    const s = df / (1 - Math.abs(2 * l - 1));
    let h = mx === r ? ((g - b) / df) % 6 : mx === g ? (b - r) / df + 2 : (r - g) / df + 4;
    h = (h * 60 + 360) % 360;
    const k = bins[Math.floor(h / 30) % 12], w = s * (1 - Math.abs(l - .5));
    k.w += w;
    k.s += s * w;
    k.sx += Math.cos(h * Math.PI / 180) * w;
    k.sy += Math.sin(h * Math.PI / 180) * w;
  }
  let bi = 0;
  bins.forEach((b, i) => { if (b.w > bins[bi].w) bi = i; });
  const b = bins[bi];
  return b.w ? [Math.round((Math.atan2(b.sy, b.sx) * 180 / Math.PI + 360) % 360), b.s / b.w] : null;
}

function setAccent(h, s) {
  const v = Math.max(.38, Math.min(.78, s)) * 100;
  root.setProperty('--accent', `hsl(${h} ${v}% 70%)`);
  root.setProperty('--ink', `hsl(${h} 45% 12%)`);
  root.setProperty('--cont', `hsl(${h} 22% 18%)`);
  root.setProperty('--line', `hsl(${h} 14% 52% / .46)`);
  root.setProperty('--track', `hsl(${h} 16% 32% / .55)`);
}

function accent(img) {
  const r = hueOf(img);
  r ? setAccent(r[0], r[1]) : setAccent(20, .55);
}

/* Give the player the exact crop the app column uses */
let wallSize = null;
function wallFit() {
  if (!wallSize) return;
  const box = $('#wall').getBoundingClientRect(), [iw, ih] = wallSize;
  const k = Math.max(box.width / iw, box.height / ih), w = iw * k, h = ih * k;
  const top = $('#v-player').parentElement.getBoundingClientRect().top;
  root.setProperty('--wsize', `${w}px ${h}px`);
  root.setProperty('--wpos', `50% ${(box.height - h) / 2 - Math.max(0, top)}px`);
  root.setProperty('--wh', box.height + 'px');
}
addEventListener('resize', wallFit);

function wall(blob, save) {
  const u = URL.createObjectURL(blob), im = new Image();
  im.onload = () => {
    $('#wall').style.backgroundImage = `url(${u})`;
    root.setProperty('--wallimg', `url(${u})`);
    document.body.classList.add('haswall');
    wallSize = [im.naturalWidth, im.naturalHeight];
    wallFit();
    if (wallUrl) URL.revokeObjectURL(wallUrl);
    wallUrl = u;
    lastImg = im;
    if (accMode === 'wallpaper') accent(im);
    if (save) db('kv', 'readwrite', s => s.put(blob, 'wall'));
    $('#wst').textContent = 'Custom wallpaper is active';
  };
  im.onerror = () => { URL.revokeObjectURL(u); toast('Could not load that image'); };
  im.src = u;
}

function resetWall() {
  $('#wall').style.backgroundImage = '';
  root.removeProperty('--wallimg');
  document.body.classList.remove('haswall');
  ['--accent', '--ink', '--cont', '--line', '--track'].forEach(p => root.removeProperty(p));
  db('kv', 'readwrite', s => s.delete('wall'));
  lastImg = null;
  $('#wst').textContent = 'Default wallpaper is active';
  if (accMode === 'custom') paintCust();
}

const clearAcc = () => ['--accent', '--ink', '--cont', '--line', '--track'].forEach(p => root.removeProperty(p));
function paint(h, s, l) {
  root.setProperty('--accent', `hsl(${h} ${s}% ${l}%)`);
  root.setProperty('--ink', l > 55 ? `hsl(${h} 45% 14%)` : '#fff');
  root.setProperty('--cont', `hsl(${h} 22% 18%)`);
  root.setProperty('--line', `hsl(${h} 14% 52% / .46)`);
  root.setProperty('--track', `hsl(${h} 16% 32% / .55)`);
}
const hsb = (h, s, b) => {
  s /= 100; b /= 100;
  const l = b * (1 - s / 2);
  const sl = l === 0 || l === 1 ? 0 : (b - l) / Math.min(l, 1 - l);
  return [h, Math.round(sl * 100), Math.round(l * 100)];
};
const paintCust = () => paint(...hsb(cust.h, cust.s, cust.b));

function setMode(m, save = true) {
  accMode = m;
  $$('#accChips .chip').forEach(c => c.classList.toggle('on', c.dataset.a === m));
  if (m === 'default') clearAcc();
  else if (m === 'wallpaper') { clearAcc(); lastImg && accent(lastImg); }
  else paintCust();
  if (save) db('kv', 'readwrite', s => s.put({ m: accMode, c: cust }, 'acc'));
}

function colorDlg() {
  const c = { ...cust };
  shIn.innerHTML = `<div class="sh">Choose accent color</div><div class="ask" style="flex-direction:column;align-items:stretch"><div id="cpv" style="height:calc(var(--u)*46);border-radius:calc(var(--u)*14)"></div><label class="cl">Hue<input type="range" id="ch" min="0" max="360" value="${c.h}"></label><label class="cl">Saturation<input type="range" id="cs" min="0" max="100" value="${c.s}"></label><label class="cl">Brightness<input type="range" id="cbr" min="20" max="100" value="${c.b}"></label><div style="display:flex;justify-content:flex-end;gap:calc(var(--u)*14);margin-top:calc(var(--u)*8)"><button class="txt" id="cx">Cancel</button><button class="btn" id="ca">Apply</button></div></div>`;
  const up = () => {
    c.h = +$('#ch').value; c.s = +$('#cs').value; c.b = +$('#cbr').value;
    const [h, s, l] = hsb(c.h, c.s, c.b);
    $('#cpv').style.background = `hsl(${h} ${s}% ${l}%)`;
  };
  ['#ch', '#cs', '#cbr'].forEach(i => { $(i).oninput = up; });
  up();
  shEl.classList.add('on');
  $('#cx').onclick = () => shEl.classList.remove('on');
  $('#ca').onclick = () => { cust = c; shEl.classList.remove('on'); setMode('custom'); };
}

$('#accChips').onclick = e => {
  const b = e.target.closest('.chip');
  if (!b) return;
  b.dataset.a === 'custom' ? colorDlg() : setMode(b.dataset.a);
};

/* SCOPED Player Album Art Theme (ONLY #v-player, never leaks to Home/EQ/Downloads/Settings) */
const THEME_KEYS = ['--accent', '--ink', '--cont', '--line', '--track', '--bg'];
const mkTheme = ([h, s]) => ({
  '--accent': `hsl(${h} ${Math.round(Math.min(.68, Math.max(.38, s)) * 100)}% 66%)`,
  '--ink': `hsl(${h} 45% 12%)`,
  '--cont': `hsl(${h} 22% 20%)`,
  '--line': `hsl(${h} 14% 55% / .45)`,
  '--track': `hsl(${h} 18% 30% / .6)`,
  '--bg': `hsl(${h} 28% 10%)`
});
const mkDrawerTheme = ([h, s]) => ({
  '--accent': `hsl(${h} ${Math.round(Math.min(.62, Math.max(.34, s)) * 100)}% 68%)`,
  '--cont': `hsl(${h} 22% 18%)`
});

let activePlayerTheme = null;

function themeFor(t, cb) {
  if (!t) return cb(null);
  if (t.th !== undefined) return cb(t.th);
  if (!t.curl) { t.th = null; return cb(null); }
  const im = new Image();
  im.onload = () => { const r = hueOf(im); t.th = r ? mkTheme(r) : null; cb(t.th); };
  im.onerror = () => { t.th = null; cb(null); };
  im.src = t.curl;
}

function clearNavTheme() {
  const ns = $('#nav').style;
  ns.removeProperty('--accent');
  ns.removeProperty('background');
}

function syncNavToPlayer() {
  const ns = $('#nav').style;
  if (pOpen && dynColors && activePlayerTheme) {
    ns.setProperty('--accent', activePlayerTheme['--accent']);
    ns.background = activePlayerTheme['--bg'];
  } else {
    clearNavTheme();
  }
}

function clearPlayerTheme() {
  activePlayerTheme = null;
  const ps = $('#v-player').style;
  THEME_KEYS.forEach(k => ps.removeProperty(k));
  clearNavTheme();
}

function applyPlayerTheme() {
  if (!dynColors) { clearPlayerTheme(); return; }
  const id = cur;
  themeFor(byId(id), th => {
    if (cur !== id) return;
    activePlayerTheme = th;
    const ps = $('#v-player').style;
    if (th) THEME_KEYS.forEach(k => ps.setProperty(k, th[k]));
    else THEME_KEYS.forEach(k => ps.removeProperty(k));
    syncNavToPlayer();
  });
}

/* SCOPED Sidebar Drawer Theme (from User profile photo) */
function applyDrawerTheme() {
  const ds = $('#drawer').style;
  if (!dynColors || !uImg) {
    ds.removeProperty('--accent');
    ds.removeProperty('--cont');
    ds.removeProperty('background');
    return;
  }
  const im = new Image();
  im.onload = () => {
    const r = hueOf(im);
    if (r && dynColors) {
      const t = mkDrawerTheme(r);
      ds.setProperty('--accent', t['--accent']);
      ds.setProperty('--cont', t['--cont']);
      ds.background = `hsl(${r[0]} 22% 15%)`;
    } else {
      ds.removeProperty('--accent');
      ds.removeProperty('--cont');
      ds.removeProperty('background');
    }
  };
  im.src = uImg;
}

/* In-Artwork Lyrics Card + Fullscreen/Dim Mode + LRCLIB Find & Scroll */
function lrcParse(t) {
  const L = [];
  let timed = false;
  (t || '').split(/\r?\n/).forEach(l => {
    const m = [...l.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];
    const x = l.replace(/\[[^\]]*\]/g, '').trim();
    if (m.length) { timed = true; m.forEach(a => L.push({ t: +a[1] * 60 + +a[2], x })); }
    else if (x) L.push({ t: -1, x });
  });
  return { L: timed ? L.filter(a => a.t >= 0).sort((a, b) => a.t - b.t) : L, timed };
}

const lyBody = () => $('#lyrBody').style.setProperty('--ly', lySz);

function mountLyr(full) {
  const el = $('#lyr');
  if (full) {
    if (el.parentElement !== document.body) document.body.appendChild(el);
  } else {
    if (el.parentElement !== $('#artWrap')) $('#artWrap').appendChild(el);
  }
}

function openLyrics() {
  if (!byId(cur)) return toast('Play a song first');
  const el = $('#lyr');
  if (el.classList.contains('on')) { closeLyrics(); return; }
  mountLyr(false);
  el.classList.add('on');
  drawLyr();
  drawActs();
}

function closeLyrics() {
  const el = $('#lyr');
  el.classList.remove('on', 'full', 'dim');
  mountLyr(false);
  $('#lyrFull').innerHTML = ic('expand');
  drawActs();
}

async function findSyncedLyr(t) {
  const b = $('#lyrBody');
  b.innerHTML = '<div class="lnone"><p>Searching synced lyrics\u2026</p></div>';
  try {
    const q = encodeURIComponent(t.title + (t.artist && t.artist !== '<unknown>' ? ' ' + t.artist : ''));
    const r = await fetch('https://lrclib.net/api/search?q=' + q);
    if (!r.ok) throw 0;
    const arr = await r.json();
    if (byId(t.id) !== t) return;
    const hit = arr.find(x => x.syncedLyrics) || arr.find(x => x.plainLyrics);
    if (hit) {
      t.lrc = hit.syncedLyrics || hit.plainLyrics;
      if (!t.online) db('songs', 'readwrite', x => x.put(songRecord(t)));
      if (cur !== t.id) return;
      drawLyr();
      toast('Lyrics loaded');
      return;
    }
    throw 0;
  } catch (e) {
    if (cur !== t.id) return;
    drawLyr('search');
    toast('No synced lyrics found online');
  }
}

function drawLyr(mode) {
  const t = byId(cur), b = $('#lyrBody');
  if (!t) return;
  $('#lbg').style.backgroundImage = t.curl ? `url(${t.curl})` : '';
  if (mode === 'edit') {
    $('#lyrSub').textContent = 'Edit lyrics';
    $('#lyrEdit').style.display = 'none';
    $('#lopt').style.display = 'none';
    b.innerHTML = `<textarea id="lta" placeholder="Paste lyrics. For synced lyrics use lines like [01:23.45] text">${esc(t.lrc || '')}</textarea><div class="two" style="justify-content:center;margin-top:calc(var(--u)*10)"><button class="txt" id="lcn">Cancel</button><button class="btn" id="lsv">Save</button></div>`;
    $('#lcn').onclick = () => drawLyr();
    $('#lsv').onclick = () => { t.lrc = $('#lta').value; if (lib.includes(t)) db('songs', 'readwrite', x => x.put(songRecord(t))); drawLyr(); };
    return;
  }
  if (mode === 'search') {
    $('#lyrSub').textContent = '';
    $('#lyrEdit').style.display = 'none';
    $('#lopt').style.display = 'none';
    b.innerHTML = `<div class="lnone"><p>Search lyrics for ${esc(t.title)}</p><button class="btn ghost" id="lfs">Find &amp; Scroll</button><button class="btn ghost" id="lms">Manual search</button><button class="txt" id="lsb">Back</button></div>`;
    $('#lfs').onclick = () => findSyncedLyr(t);
    $('#lms').onclick = () => {
      try {
        window.open('https://www.google.com/search?q=' + encodeURIComponent(t.title + ' ' + (t.artist !== '<unknown>' ? t.artist : '') + ' lyrics'), '_blank') || toast('Popups are blocked here');
      } catch (e) { toast('Could not open search'); }
    };
    $('#lsb').onclick = () => drawLyr();
    return;
  }
  lyr = lrcParse(t.lrc);
  $('#lyrSub').textContent = !t.lrc ? '' : lyr.timed ? 'Synced lyrics' : 'Lyrics';
  $('#lyrEdit').style.display = t.lrc ? '' : 'none';
  $('#lopt').style.display = t.lrc ? '' : 'none';
  lyi = -1;
  b.innerHTML = lyr.L.length
    ? lyr.L.map((l, i) => `<p data-i="${i}">${esc(l.x)}</p>`).join('')
    : '<div class="lnone"><button class="btn" id="ladd">Add lyrics</button><button class="btn" id="lsr">Search lyrics</button></div>';
  const a = $('#ladd');
  if (a) { a.onclick = () => drawLyr('edit'); $('#lsr').onclick = () => drawLyr('search'); }
}

function lyrSync() {
  if (!lyr || !lyr.timed || !$('#lyr').classList.contains('on')) return;
  let i = -1;
  lyr.L.forEach((l, k) => { if (audio.currentTime >= l.t) i = k; });
  if (i !== lyi) {
    lyi = i;
    const ps = $$('#lyrBody p');
    ps.forEach((p, k) => p.classList.toggle('cl', k === i));
    ps[i] && ps[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
}

$('#lyrEdit').onclick = () => drawLyr('edit');
$('#lyrX').onclick = closeLyrics;
$('#lyrFull').onclick = () => {
  const el = $('#lyr');
  const f = el.classList.toggle('full');
  if (!f) el.classList.remove('dim');
  mountLyr(f);
  $('#lyrFull').innerHTML = ic(f ? 'collapse' : 'expand');
};
$('#lyrBody').onclick = e => {
  const p = e.target.closest('p[data-i]');
  if (p && lyr && lyr.timed) audio.currentTime = lyr.L[+p.dataset.i].t;
};
$('#lopt').onclick = () => {
  shIn.innerHTML = `<div class="cz"><div class="czh"><b>Lyrics display</b><button id="lox">${ic('close')}</button></div><p>Adjust lyric size or switch to an immersive black screen.</p><label class="tg" style="padding:calc(var(--u)*8) 0">Dim background<input type="checkbox" id="ldim"${$('#lyr').classList.contains('dim') ? ' checked' : ''}></label><div class="fr"><b>Text size</b><span id="lsz">${lySz} sp</span></div><div id="lsl"></div><div class="ex">Example: Let the music carry you away.</div><button class="btn wide" id="lbk">Back to lyrics</button></div>`;
  shEl.classList.add('on');
  $('#lox').onclick = $('#lbk').onclick = () => shEl.classList.remove('on');
  $('#ldim').onchange = e => {
    const on = e.target.checked;
    $('#lyr').classList.toggle('dim', on);
    if (on) {
      $('#lyr').classList.add('full');
      mountLyr(true);
      $('#lyrFull').innerHTML = ic('collapse');
      shEl.classList.remove('on');
    }
  };
  mkSlider($('#lsl'), 12, 28, lySz, v => { lySz = v; $('#lsz').textContent = v + ' sp'; lyBody(); });
};
$('#dimX').onclick = closeLyrics;
lyBody();

/* Player Shortcuts, Expandable Toolbar, Volume, Double-Tap Seek */
const ACT = {
  like: { l: 'Like', i: 'heart0', f: () => cur != null && toggleFav(cur) },
  lyrics: { l: 'Lyrics', i: 'cc', f: () => openLyrics() },
  add: { l: 'Add', i: 'plus', f: () => cur != null && addPl([cur]) },
  queue: { l: 'Queue', i: 'queue', f: () => showQueue() },
  share: { l: 'Share', i: 'share', f: () => cur != null && shareIds([cur]) },
  timer: { l: 'Timer', i: 'alarm', f: () => show('settings') },
  info: { l: 'Track Info', i: 'info', f: () => cur != null && info(cur) },
  locate: {
    l: 'Locate Track', i: 'pin', f: () => {
      if (cur == null) return;
      open = null;
      tab = 'songs';
      $('#q').value = '';
      $$('.tab').forEach(x => x.classList.toggle('on', x.dataset.t === 'songs'));
      show('home');
      render();
      setTimeout(() => { const r = $('#list [data-id="' + cur + '"]'); r && r.scrollIntoView({ block: 'center' }); }, 60);
    }
  }
};

function drawActs() {
  const t = byId(cur), fv = !!t && pls[0].ids.includes(t.id), lyOn = $('#lyr').classList.contains('on');
  ['#fav', '#qbtn'].forEach((z, k) => {
    const b = $(z), key = sc[k], a = ACT[key];
    const lk = key === 'like' && fv;
    const on = lk || (key === 'lyrics' && lyOn);
    b.innerHTML = ic(lk ? 'heart' : a.i);
    b.onclick = a.f;
    b.classList.toggle('act', on);
    b.setAttribute('aria-label', a.l);
  });
}

function buildTbs() {
  $('#tbs').innerHTML = Object.keys(ACT).filter(k => !sc.includes(k))
    .map(k => `<button data-k="${k}">${ic(ACT[k].i)}<span>${ACT[k].l}</span></button>`).join('');
}
$('#tbs').onclick = e => { const b = e.target.closest('[data-k]'); if (b) ACT[b.dataset.k].f(); };
$('#pdots').onclick = () => { buildTbs(); $('#acts').classList.add('tb'); };
$('#tbX').onclick = () => $('#acts').classList.remove('tb');
$('#tbEdit').onclick = () => custDlg();

function custDlg() {
  let tmp = [...sc];
  const draw = () => {
    shIn.innerHTML = `<div class="cz"><div class="czh"><b>Customize player shortcuts</b><button id="czx">${ic('close')}</button></div><p>Choose up to two actions for the player row. Changes take effect when you save.</p><h4>Player shortcuts (${tmp.length}/2)</h4><div class="cg">${tmp.map(k => `<div class="cc on"><i>${ic(ACT[k].i)}</i><b>${ACT[k].l}</b><button data-r="${k}">\u2212 Remove</button></div>`).join('')}</div><h4>Available actions</h4>${tmp.length >= 2 ? '<p>Maximum reached. Remove a shortcut above to add another.</p>' : ''}<div class="cg3">${Object.keys(ACT).filter(k => !tmp.includes(k)).map(k => `<button class="cc" data-a="${k}"${tmp.length >= 2 ? ' disabled' : ''}><i>${ic(ACT[k].i)}</i><b>${ACT[k].l}</b><span>${tmp.length >= 2 ? 'Limit reached' : 'Add'}</span></button>`).join('')}</div><div class="czf"><button class="txt" id="czr">Reset</button><button class="txt" id="czc">Cancel</button><button class="btn" id="czs">Save</button></div></div>`;
    $('#czx').onclick = $('#czc').onclick = () => shEl.classList.remove('on');
    $('#czr').onclick = () => { tmp = ['like', 'lyrics']; draw(); };
    $('#czs').onclick = () => {
      if (!tmp.length) return;
      sc = tmp.slice();
      while (sc.length < 2) sc.push(Object.keys(ACT).find(k => !sc.includes(k)));
      shEl.classList.remove('on');
      drawActs();
      buildTbs();
    };
    $$('#sheet [data-r]').forEach(b => { b.onclick = () => { tmp = tmp.filter(k => k !== b.dataset.r); draw(); }; });
    $$('#sheet [data-a]').forEach(b => { b.onclick = () => { if (tmp.length < 2) { tmp.push(b.dataset.a); draw(); } }; });
  };
  draw();
  shEl.classList.add('on');
}

function ui() {
  const t = byId(cur);
  $('#mArt').innerHTML = $('#bigArt').innerHTML = art(t);
  $('#mt').textContent = $('#pt').textContent = t ? t.title : 'Nothing playing';
  $('#ms').textContent = t ? (qname ? 'From ' + qname : t.artist) : '';
  $('#pa').textContent = t ? t.artist : '';
  applyPlayerTheme();
  drawActs();
  if (t && $('#lyr').classList.contains('on') && !$('#lta')) drawLyr();
  if (t && 'mediaSession' in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: t.title, artist: t.artist, album: t.album,
        artwork: t.curl ? [{ src: t.curl }] : []
      });
    } catch (e) {}
  }
}

/* Sliders Helper */
function mkSlider(el, min, max, val, cb) {
  el.classList.add('sk');
  el.innerHTML = '<i class="a"></i><u></u><i class="b"><s></s></i>';
  const a = el.children[0], b = el.children[2];
  const set = x => {
    const p = (x - min) / (max - min);
    a.style.flexGrow = p;
    b.style.flexGrow = Math.max(1 - p, .0001);
  };
  const mv = e => {
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const v = Math.round(min + p * (max - min));
    set(v);
    cb(v);
  };
  el.onpointerdown = e => { try { el.setPointerCapture(e.pointerId); } catch (x) {} el._d = 1; mv(e); };
  el.onpointermove = e => { if (el._d) mv(e); };
  el.onpointerup = el.onpointercancel = () => { el._d = 0; };
  set(val);
  return set;
}

const updVolIcon = v => { $('#vic').innerHTML = ic(v <= 0 ? 'vol0' : v < .5 ? 'vol1' : 'volume'); };
const setVsl = mkSlider($('#vsl'), 0, 100, Math.round(audio.volume * 100), v => { audio.volume = v / 100; updVolIcon(v / 100); });
audio.addEventListener('volumechange', () => { setVsl(Math.round(audio.volume * 100)); updVolIcon(audio.volume); });
updVolIcon(audio.volume);

const vb = $('#vbox'), vtr = vb.firstElementChild.firstElementChild;
let vh;
const setVol = e => {
  const r = vb.firstElementChild.getBoundingClientRect();
  const v = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height));
  audio.volume = v;
  vtr.style.height = v * 100 + '%';
  clearTimeout(vh);
  vh = setTimeout(() => vb.classList.remove('on'), 2400);
};
vb.onpointerdown = e => { try { vb.setPointerCapture(e.pointerId); } catch (x) {} vb._d = 1; setVol(e); };
vb.onpointermove = e => { if (vb._d) setVol(e); };
vb.onpointerup = vb.onpointercancel = () => { vb._d = 0; };
$('#vol').onclick = () => {
  vtr.style.height = audio.volume * 100 + '%';
  vb.classList.toggle('on');
  if (vb.classList.contains('on')) {
    clearTimeout(vh);
    vh = setTimeout(() => vb.classList.remove('on'), 2800);
  }
};
$('#outb').onclick = () => toast('Output: this device speaker');
$('#bigArt').addEventListener('pointerup', e => {
  if (vb.classList.contains('on')) { vb.classList.remove('on'); return; }
  const n = Date.now(), r = e.currentTarget.getBoundingClientRect();
  const right = e.clientX > r.left + r.width / 2;
  if (n - ltap < 320) {
    audio.currentTime = Math.max(0, audio.currentTime + (right ? 1 : -1) * dts);
    toast((right ? '+' : '\u2212') + dts + 's');
  }
  ltap = n;
});

/* Equalizer UI + Web Audio DSP Engine */
let ctx, filters = [];
let wallUrl = '';
const fx = { bass: false, loud: false, rev: false, mix: .4, room: 'Cathedral', voc: false, comp: false, d3: false, boost: 12, red: -3 };
const ROOMS = { Room: [.4, 3], Studio: [.8, 2.5], Cave: [2.5, 2], Hall: [3, 2.2], Cathedral: [5, 1.8], Club: [1.2, 3] };
const EQ9 = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000];
const eq = { on: true, pre: 0, g: EQ9.map(() => 0) };
const PRE9 = { Flat: EQ9.map(() => 0), 'Bass Boost': [6, 5, 4, 2, 0, 0, 0, 0, 0], Vocal: [-2, -2, -1, 1, 3, 4, 3, 1, 0] };
let curPre = 'Flat', G = {};

$('#eqb').innerHTML = EQ9.map((f, i) => `<div class="bc"><div class="vs" data-i="${i}"><i class="vt"></i><i class="vf"></i><u></u></div><span>${f >= 1000 ? f / 1000 + 'K' : f}</span></div>`).join('');

function bandUi(i) {
  const el = $('.vs[data-i="' + i + '"]'), p = (eq.g[i] + 12) / 24;
  el.children[0].style.height = `calc(${(1 - p) * 100}% - calc(var(--u)*5))`;
  el.children[1].style.height = `calc(${p * 100}% - calc(var(--u)*5))`;
  el.children[2].style.bottom = `calc(${p * 100}% - calc(var(--u)*1.75))`;
}

const drawPre = () => {
  $('#prs').innerHTML = ['Flat', 'Bass Boost', 'Vocal', 'Custom'].map(n => `<button class="${n === curPre ? 'on' : ''}">${n}</button>`).join('') +
    `<button class="rs" aria-label="Reset EQ">${ic('reset')}</button>`;
};

$$('.vs').forEach(el => {
  const mv = e => {
    const r = el.getBoundingClientRect(), i = +el.dataset.i;
    eq.g[i] = Math.round(Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height)) * 24 - 12);
    bandUi(i);
    curPre = 'Custom';
    drawPre();
    fxApply();
  };
  el.onpointerdown = e => { try { el.setPointerCapture(e.pointerId); } catch (x) {} el._d = 1; mv(e); };
  el.onpointermove = e => { if (el._d) mv(e); };
  el.onpointerup = el.onpointercancel = () => { el._d = 0; };
});

$('#prs').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.classList.contains('rs')) { eq.g = EQ9.map(() => 0); curPre = 'Flat'; }
  else if (PRE9[b.textContent]) { eq.g = PRE9[b.textContent].slice(); curPre = b.textContent; }
  else return;
  EQ9.forEach((f, i) => bandUi(i));
  drawPre();
  fxApply();
};

drawPre();
EQ9.forEach((f, i) => bandUi(i));
$('#eqon').onchange = e => { eq.on = e.target.checked; fxApply(); };

const setPre = mkSlider($('#prsl'), -12, 0, 0, v => { eq.pre = v; $('#prv').textContent = v.toFixed(1) + ' dB'; fxApply(); });
$('#prRst').onclick = () => { eq.pre = 0; setPre(0); $('#prv').textContent = '0.0 dB'; fxApply(); };

const setTmp = mkSlider($('#tpsl'), 30, 230, 100, v => {
  audio.defaultPlaybackRate = audio.playbackRate = v / 100;
  audio.preservesPitch = true;
  $('#tpv').textContent = v + '%';
});
$('#tpRst').onclick = () => { audio.defaultPlaybackRate = audio.playbackRate = 1; setTmp(100); $('#tpv').textContent = '100%'; };

const FXR = [
  ['d3', 'Widen Audio', 'Spread the stereo image', 'cube'],
  ['bass', 'Bass Boost', 'Feel the low end', 'speaker'],
  ['voc', 'Clear Vocals', 'Enhance voice clarity', 'mic'],
  ['comp', 'Studio Compressor', 'Smooth peaks naturally', 'sliders'],
  ['loud', 'Loudness Normalization', 'Level matching and gentle peak protection', 'wave'],
  ['rev', 'Reverb', 'Add space and depth', 'album']
];

$('#fxl').innerHTML = FXR.map(([k, n, t, i]) =>
  `<div class="fxr"><i>${ic(i)}</i><div><b>${n}</b><p>${t}</p></div><label class="tg"><input type="checkbox" data-fx="${k}"></label></div>` +
  (k === 'loud'
    ? `<div class="fxx" data-for="loud" style="display:none"><div class="fr"><b id="qbv">Quiet audio boost \u00b7 +12.0 dB</b><button class="rbtn" id="qbRst">${ic('reset')}</button></div><div id="qbs"></div><div class="fr"><b id="lrv">Loud audio reduction \u00b7 \u22123.0 dB</b><button class="rbtn" id="lrRst">${ic('reset')}</button></div><div id="lrs"></div></div>`
    : k === 'rev'
      ? `<div class="fxx" data-for="rev" style="display:none"><div class="rg" id="rg">${Object.keys(ROOMS).map(r => `<button class="${r === fx.room ? 'on' : ''}">${r}</button>`).join('')}</div><div class="fr"><b id="rmv">Reverb Mix 40%</b><button class="rbtn" id="rmRst">${ic('reset')}</button></div><div id="rms"></div></div>`
      : '')
).join('');

$$('[data-fx]').forEach(i => {
  i.onchange = e => {
    const k = i.dataset.fx;
    fx[k] = e.target.checked;
    $$('.fxx').forEach(x => { x.style.display = fx[x.dataset.for] ? '' : 'none'; });
    fxApply();
  };
});

const setQb = mkSlider($('#qbs'), 0, 12, 12, v => { fx.boost = v; $('#qbv').textContent = 'Quiet audio boost \u00b7 +' + v.toFixed(1) + ' dB'; fxApply(); });
const setLr = mkSlider($('#lrs'), -12, 0, -3, v => { fx.red = v; $('#lrv').textContent = 'Loud audio reduction \u00b7 ' + v.toFixed(1) + ' dB'; fxApply(); });
const setRm = mkSlider($('#rms'), 0, 100, 40, v => { fx.mix = v / 100; $('#rmv').textContent = 'Reverb Mix ' + v + '%'; fxApply(); });
$('#qbRst').onclick = () => { fx.boost = 12; setQb(12); $('#qbv').textContent = 'Quiet audio boost \u00b7 +12.0 dB'; fxApply(); };
$('#lrRst').onclick = () => { fx.red = -3; setLr(-3); $('#lrv').textContent = 'Loud audio reduction \u00b7 \u22123.0 dB'; fxApply(); };
$('#rmRst').onclick = () => { fx.mix = .4; setRm(40); $('#rmv').textContent = 'Reverb Mix 40%'; fxApply(); };
$('#rg').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  fx.room = b.textContent;
  $$('#rg button').forEach(x => x.classList.toggle('on', x === b));
  fxApply(true);
};

/* DSP Engine — one persistent Web Audio graph */
const BQ = { Q: 1.41, bassHz: 90, bassDb: 6, vocHz: 3000, vocDb: 3, vocQ: .9, K3D: 1.35 };
const RV = {
  Room: [.45, 2.2, .004, .55],
  Studio: [.9, 2.4, .008, .5],
  Cave: [2.6, 1.6, .02, .3],
  Hall: [2.2, 2.2, .02, .4],
  Cathedral: [2.8, 1.8, .025, .3],
  Club: [1.3, 2.8, .006, .45]
};

let mediaSource = null;
let contextResume = null;
let NRM = { s: 0, n: 0, pk: 0 };

const dbv = d => Math.pow(10, d / 20);
const sm = (param, value, time = .03) => {
  if (!param || !ctx) return;
  try {
    param.setTargetAtTime(value, ctx.currentTime, Math.max(.001, time));
  } catch (e) {
    try { param.value = value; } catch (x) {}
  }
};

function processingWanted() {
  const eqActive = eq.on && (eq.pre !== 0 || eq.g.some(v => v !== 0));
  return eqActive || fx.bass || fx.voc || fx.comp || fx.loud || fx.d3 || fx.rev;
}

function bqMag(type, f0, Q, g, sr, f) {
  const A = Math.pow(10, g / 40), w0 = 2 * Math.PI * f0 / sr;
  const c = Math.cos(w0), sn = Math.sin(w0);
  let b0, b1, b2, a0, a1, a2;
  if (type === 'peak') {
    const al = sn / (2 * Q);
    b0 = 1 + al * A; b1 = -2 * c; b2 = 1 - al * A;
    a0 = 1 + al / A; a1 = -2 * c; a2 = 1 - al / A;
  } else {
    const al = sn / 2 * Math.SQRT2, r = 2 * Math.sqrt(A) * al;
    b0 = A * ((A + 1) - (A - 1) * c + r);
    b1 = 2 * A * ((A - 1) - (A + 1) * c);
    b2 = A * ((A + 1) - (A - 1) * c - r);
    a0 = (A + 1) + (A - 1) * c + r;
    a1 = -2 * ((A - 1) + (A + 1) * c);
    a2 = (A + 1) + (A - 1) * c - r;
  }
  const w = 2 * Math.PI * f / sr;
  const c1 = Math.cos(w), s1 = Math.sin(w), c2 = Math.cos(2 * w), s2 = Math.sin(2 * w);
  const nr = b0 + b1 * c1 + b2 * c2, ni = -(b1 * s1 + b2 * s2);
  const dr = a0 + a1 * c1 + a2 * c2, di = -(a1 * s1 + a2 * s2);
  return Math.sqrt((nr * nr + ni * ni) / Math.max(1e-12, dr * dr + di * di));
}

function irb(name) {
  const preset = RV[name] || RV.Cathedral;
  const [seconds, decay, preDelay, damping] = preset;
  const sampleRate = ctx.sampleRate, offset = Math.floor(sampleRate * preDelay);
  const length = Math.max(1, Math.floor(sampleRate * seconds) + offset);
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let smooth = 0;
    for (let i = offset; i < length; i++) {
      const t = (i - offset) / Math.max(1, length - offset);
      const envelope = Math.pow(1 - t, decay) * Math.exp(-3 * t);
      const alpha = Math.max(.04, damping * (1 - .85 * t));
      smooth += ((Math.random() * 2 - 1) - smooth) * alpha;
      data[i] = smooth * envelope * Math.min(1, (i - offset) / (sampleRate * .004));
    }
  }
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let energy = 0;
    for (let i = 0; i < data.length; i++) energy += data[i] * data[i];
    const k = .8 / Math.sqrt(energy || 1);
    for (let i = 0; i < data.length; i++) data[i] *= k;
  }
  return buffer;
}

function dspBuild() {
  const gain = () => ctx.createGain();
  const bq = (type, freq, q) => {
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq;
    if (q !== undefined) f.Q.value = q;
    return f;
  };
  G.pre = gain();
  G.pre.channelCount = 2;
  G.pre.channelCountMode = 'explicit';
  filters = EQ9.map((f, i) => bq(i === 0 ? 'lowshelf' : i === EQ9.length - 1 ? 'highshelf' : 'peaking', f, 1.1));
  G.bass = bq('lowshelf', BQ.bassHz);
  G.voc = bq('peaking', BQ.vocHz, BQ.vocQ);

  G.split = ctx.createChannelSplitter(2);
  G.merge = ctx.createChannelMerger(2);
  const a = (1 + BQ.K3D) / (2 * BQ.K3D), b = (1 - BQ.K3D) / (2 * BQ.K3D);
  G.w = [[0, 0, a], [1, 0, b], [1, 1, a], [0, 1, b]].map(([i, o, v]) => {
    const g = gain();
    g.gain.value = v;
    G.split.connect(g, i);
    g.connect(G.merge, 0, o);
    return g;
  });

  G.comp = ctx.createDynamicsCompressor();
  [['threshold', -20], ['knee', 18], ['ratio', 2.5], ['attack', .012], ['release', .22]]
    .forEach(([k, v]) => { G.comp[k].value = v; });
  G.cg = gain();
  G.cg.gain.value = dbv(1.5);
  G.lvl = gain();
  G.dg = gain();
  G.wg = gain();
  G.cv = ctx.createConvolver();
  G.out = gain();
  G.lim = ctx.createDynamicsCompressor();
  [['threshold', -1.5], ['knee', 0], ['ratio', 20], ['attack', .003], ['release', .2]]
    .forEach(([k, v]) => { G.lim[k].value = v; });

  G.shelf = bq('highshelf', 1681);
  G.shelf.gain.value = 4;
  G.hp = bq('highpass', 38, .5);
  G.an = ctx.createAnalyser();
  G.ap = ctx.createAnalyser();
  G.an.fftSize = G.ap.fftSize = 2048;
  G.shelf.connect(G.hp);
  G.hp.connect(G.an);
  G.b1 = new Float32Array(2048);
  G.b2 = new Float32Array(2048);
  G.key = null;
}

/* One straight path: source -> only the stages that are switched on -> speakers */
function route() {
  const key = [fx.bass, fx.voc, fx.d3, fx.comp, fx.loud, fx.rev, eq.on && (eq.pre !== 0 || eq.g.some(v => v !== 0))].map(Number).join('');
  if (key === G.key) return;
  G.key = key;

  [mediaSource, G.pre, ...filters, G.bass, G.voc, G.merge, G.comp, G.cg, G.lvl, G.dg, G.cv, G.wg, G.out, G.lim]
    .forEach(n => n.disconnect());

  let node = mediaSource;
  const add = (input, output = input) => { node.connect(input); node = output; };
  add(G.pre);
  filters.forEach(f => add(f));
  if (fx.bass) add(G.bass);
  if (fx.voc) add(G.voc);
  if (fx.d3) add(G.split, G.merge);
  if (fx.comp) { add(G.comp); add(G.cg); }
  if (fx.loud) {
    node.connect(G.shelf);
    add(G.lvl);
  }
  if (fx.rev) {
    node.connect(G.dg);
    node.connect(G.cv);
    G.cv.connect(G.wg);
    G.dg.connect(G.out);
    node = G.wg;
  }
  node.connect(G.out);
  const eqActive = eq.on && (eq.pre !== 0 || eq.g.some(v => v !== 0));
  if (eqActive || key.includes('1')) { G.out.connect(G.lim); G.lim.connect(ctx.destination); }
  else G.out.connect(ctx.destination);
}

function dspApply(roomChanged = false) {
  if (!G.ok || !ctx) return 1;
  G.pre.gain.value = eq.on ? dbv(eq.pre) : 1;
  filters.forEach((f, i) => { f.gain.value = eq.on ? eq.g[i] : 0; });
  G.bass.gain.value = BQ.bassDb;
  G.voc.gain.value = BQ.vocDb;
  const mix = Math.max(0, Math.min(1, fx.mix));
  G.dg.gain.value = Math.cos(mix * Math.PI / 2);
  G.wg.gain.value = Math.sin(mix * Math.PI / 2);
  if (fx.rev && (roomChanged || !G.cv.buffer || G.room !== fx.room)) {
    G.cv.disconnect();
    G.cv = ctx.createConvolver();
    G.cv.normalize = false;
    G.cv.buffer = irb(fx.room);
    G.key = null;
    G.room = fx.room;
  }
  if (fx.loud && !G.loudWas) NRM = { s: 0, n: 0 };
  G.loudWas = fx.loud;
  if (!fx.loud) G.lvl.gain.value = 1;
  route();
  return 1;
}

function normTick() {
  if (!G.ok || audio.paused || !fx.loud || audio.volume < .02) return;
  G.an.getFloatTimeDomainData(G.b1);
  let square = 0;
  for (let i = 0; i < G.b1.length; i++) square += G.b1[i] * G.b1[i];
  square /= G.b1.length * audio.volume * audio.volume;
  if (square < 1e-4) return;
  NRM.n++;
  NRM.s += (square - NRM.s) / Math.min(NRM.n, 60);
  if (NRM.n < 5) return;
  const level = -.691 + 10 * Math.log10(NRM.s);
  sm(G.lvl.gain, dbv(Math.max(fx.red, Math.min(fx.boost, -14 - level))), .8);
}

function normReset() {
  NRM = { s: 0, n: 0 };
  if (G.ok) sm(G.lvl.gain, 1, .3);
}

function updateHeadroomText() {
  const info = $('#hrn');
  if (info) info.textContent = 'A limiter catches peaks, so boosts keep their volume.';
}

function initAudio() {
  if (!ctx || ctx.state !== 'running' || G.ok || G.failed) return;
  if (!audio.crossOrigin && /^https:/.test(audio.src)) return;
  try {
    dspBuild();
    if (!mediaSource) mediaSource = ctx.createMediaElementSource(audio);
    G.ok = true;
    updateHeadroomText(dspApply(true));
  } catch (error) {
    G.ok = false;
    G.failed = true;
    if (mediaSource) { mediaSource.disconnect(); mediaSource.connect(ctx.destination); }
    console.error('MONOLITH audio effects could not initialize:', error);
    toast('Effects unavailable; normal song playback continues');
  }
}

function ensureAudioContext() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;

  if (!ctx) {
    try { ctx = new AC({ latencyHint: 'playback' }); }
    catch (e) { try { ctx = new AC(); } catch (x) { return null; } }

    ctx.addEventListener('statechange', () => {
      if (ctx && ctx.state === 'running') initAudio();
    });
  }

  if (ctx.state === 'running') {
    initAudio();
  } else if (!contextResume) {
    try {
      contextResume = ctx.resume()
        .then(() => {
          if (ctx && ctx.state === 'running') initAudio();
        })
        .catch(error => {
          console.warn('AudioContext resume was blocked:', error);
        })
        .finally(() => { contextResume = null; });
    } catch (error) {
      contextResume = null;
    }
  }
  return ctx;
}

/* Once effects are on, all sound goes through Web Audio, so keep its output alive */
function reviveOutput() {
  if (!ctx || !G.ok) return;
  ctx.suspend().then(() => ctx.resume()).catch(() => {});
}
audio.addEventListener('playing', () => { if (ctx && G.ok && ctx.state !== 'running') ctx.resume().catch(() => {}); });
if (navigator.mediaDevices) navigator.mediaDevices.addEventListener('devicechange', reviveOutput);

function fxApply(roomChanged = false) {
  // Critical playback rule: do not create a MediaElementSource just because
  // the user clicked somewhere or pressed Play. Native HTMLAudio playback
  // remains untouched until an EQ band/preamp or a sound effect is actually
  // enabled. This prevents an unused/failed DSP graph from silencing songs.
  if (G.ok) {
    const hr = dspApply(roomChanged);
    updateHeadroomText(hr);
    if (ctx && ctx.state !== 'running') ensureAudioContext();
    return;
  }
  if (G.failed || !processingWanted()) return;

  const context = ensureAudioContext();
  if (!context) {
    toast('Audio effects are unavailable; normal playback is unchanged');
  }
}

// Do not initialize Web Audio on generic pointer/click/keyboard events or on
// every play event. The first deliberate EQ/effect change is the only trigger.
audio.addEventListener('loadstart', normReset);
setInterval(normTick, 100);

/* Settings & Downloads */
document.body.classList.add('dk');
$('#sdark').onchange = e => document.body.classList.toggle('dk', e.target.checked);
$('#sdyn').onchange = e => {
  dynColors = e.target.checked;
  db('kv', 'readwrite', s => s.put(dynColors, 'dyn'));
  applyPlayerTheme();
  applyDrawerTheme();
};
$('#spvol').onchange = e => {
  showPVol = e.target.checked;
  $('#vrow').classList.toggle('hide', !showPVol);
  db('kv', 'readwrite', s => s.put(showPVol, 'pvol'));
  layoutP();
};
$('#ssb').onchange = e => document.body.classList.toggle('nosb', !e.target.checked);
$('#sqs').onchange = e => document.body.classList.toggle('qs', e.target.checked);
$('#sdef').onclick = () => toast('Default player can only be set in the Android app');
$('#sref').onclick = () => { render(); updClearSub(); toast('Library refreshed'); };

$('#sclr').onclick = () => {
  if (!lib.length) return toast('No songs currently loaded');
  shIn.innerHTML = `<div class="cz"><div class="czh"><b>Remove loaded songs?</b><button id="clx">${ic('close')}</button></div><p>This will remove all ${lib.length} currently loaded song${lib.length === 1 ? '' : 's'} from the library and clear playlists. Your files on disk won\u2019t be deleted.</p><div class="czf"><button class="txt" id="clc">Cancel</button><button class="btn danger" id="clok">Remove all</button></div></div>`;
  shEl.classList.add('on');
  $('#clx').onclick = $('#clc').onclick = () => shEl.classList.remove('on');
  $('#clok').onclick = () => { shEl.classList.remove('on'); clearLoadedSongs(); };
};

$('#sdt').onclick = e => {
  const a = [5, 10, 15, 30];
  dts = a[(a.indexOf(dts) + 1) % 4];
  e.target.textContent = dts + 's';
};

$('#slUnit').onclick = e => {
  const c = e.target.closest('.chip');
  if (!c) return;
  slUnit = c.dataset.su;
  $$('#slUnit .chip').forEach(x => x.classList.toggle('on', x === c));
  $('#slLbl').textContent = { s: 'Seconds', m: 'Minutes', h: 'Hours' }[slUnit];
  $('#slHint').textContent = {
    s: 'Choose 1 to 43200 seconds (up to 12 hours).',
    m: 'Choose 1 to 720 minutes (up to 12 hours).',
    h: 'Choose 1 to 12 hours.'
  }[slUnit];
};

$('#slb').onclick = () => {
  const v = +$('#slm').value;
  const max = { s: 43200, m: 720, h: 12 }[slUnit];
  if (v > 0 && v <= max) {
    const ms = v * { s: 1000, m: 60000, h: 3600000 }[slUnit];
    clearTimeout(slT);
    slT = setTimeout(() => { audio.pause(); toast('Sleep timer ended'); }, ms);
    toast('Sleep timer set for ' + v + ' ' + { s: 'sec', m: 'min', h: 'hr' }[slUnit]);
  } else {
    toast('Enter a value up to 12 hours');
  }
};

$('#wpIn2').onchange = e => { const f = e.target.files[0]; e.target.value = ''; f && wall(f, true); };
$('#wpRm').onclick = resetWall;

async function fetchLink(u) {
  const st = $('#dstat');
  $('#dgo').disabled = true;
  st.style.display = 'block';
  st.textContent = 'Checking media link\u2026';
  try {
    const r = await fetch(u);
    if (!r.ok) throw 0;
    const b = await r.blob();
    const n = decodeURIComponent(u.split('?')[0].split('/').pop()) || 'download.mp3';
    if (/^text\/|json|xml/.test(b.type)) throw 0;
    const ok = await add([new File([b], n, { type: /^audio/.test(b.type) ? b.type : 'audio/mpeg' })]);
    if (!ok) throw 0;
    st.textContent = 'Saved to library';
    $('#dlink').value = '';
  } catch (e) {
    st.textContent = 'Could not fetch that link here (the site blocks direct downloads). Use Add songs instead.';
  } finally {
    $('#dgo').disabled = false;
  }
}

/* Free music search: Jamendo and Internet Archive */
const JAMENDO_ID = 'a4552659';
let found = [], searchNo = 0;
const https = u => /^https:\/\//.test(u || '') ? u : '';
const json = async u => { const r = await fetch(u); if (!r.ok) throw 0; return r.json(); };

async function jamendo(q) {
  const d = await json('https://api.jamendo.com/v3.0/tracks/?format=json&limit=10&audioformat=mp32&client_id=' + JAMENDO_ID + '&search=' + encodeURIComponent(q));
  if (d.headers && d.headers.status !== 'success') throw 0;
  return d.results.map(t => ({
    title: t.name, artist: t.artist_name, source: 'Jamendo', art: https(t.image),
    page: https(t.shareurl), licence: https(t.license_ccurl), play: https(t.audio),
    file: t.audiodownload_allowed === false ? '' : https(t.audiodownload)
  }));
}

async function archive(q) {
  const words = q.replace(/[^\p{L}\p{M}\p{N} ]/gu, ' ').trim().toLowerCase();
  if (!words) return [];
  const d = await json('https://archive.org/advancedsearch.php?output=json&rows=8&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=licenseurl&q=' +
    encodeURIComponent('(' + words + ') AND mediatype:audio AND licenseurl:*creativecommons*'));
  return d.response.docs.map(t => ({
    title: String(t.title || t.identifier), artist: [].concat(t.creator || 'Unknown artist').join(', '), source: 'Internet Archive',
    art: 'https://archive.org/services/img/' + encodeURIComponent(t.identifier),
    page: 'https://archive.org/details/' + encodeURIComponent(t.identifier),
    licence: https(String(t.licenseurl || '').replace(/^http:/, 'https:')), item: t.identifier
  }));
}

const playLabel = t => online && cur === online.id && online.url === t.play && !audio.paused ? 'Pause' : 'Play';
const syncFound = () => document.querySelectorAll('#dres [data-play]').forEach(b => { b.textContent = playLabel(found[b.dataset.play]); });
['play', 'pause'].forEach(e => audio.addEventListener(e, syncFound));

function drawFound() {
  const link = (u, text) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener" style="color:inherit">${text}</a>` : text;
  $('#dres').innerHTML = found.map((t, i) => `<div class="card2">
    <div style="display:flex;gap:12px;align-items:center">
      ${t.art ? `<img src="${esc(t.art)}" alt="" width="56" height="56" style="border-radius:10px;object-fit:cover">` : ''}
      <div style="min-width:0;overflow-wrap:anywhere"><b>${esc(t.title)}</b><br>
      <small>${esc(t.artist)} · ${link(t.page, t.source)} · ${link(t.licence, 'Licence')}</small></div>
    </div>
    <div class="two dlact">${t.item
      ? `<button class="btn" data-open="${i}">Show tracks</button>`
      : `<button class="btn" data-play="${i}">${playLabel(t)}</button>${t.file ? `<button class="btn" data-get="${i}">Download</button>` : ''}`}</div>
  </div>`).join('');
}

async function searchMusic(q) {
  const no = ++searchNo, st = $('#dstat');
  found = [];
  drawFound();
  st.style.display = 'block';
  st.textContent = 'Searching songs\u2026';
  const res = await Promise.allSettled([jamendo(q), archive(q)]);
  if (no !== searchNo) return;
  found = res.flatMap(r => r.value || []);
  const failed = ['Jamendo', 'Internet Archive'].filter((n, i) => res[i].status === 'rejected');
  st.textContent = (found.length ? found.length + ' results' : 'No free music found') + (failed.length ? '. Could not reach ' + failed.join(' or ') : '');
  drawFound();
}

async function openItem(i) {
  const t = found[i], no = searchNo;
  try {
    const d = await json('https://archive.org/metadata/' + encodeURIComponent(t.item));
    if (no !== searchNo) return;
    const tracks = (d.files || []).filter(f => /\.mp3$/i.test(f.name) && f.private !== 'true').slice(0, 40).map(f => {
      const u = 'https://archive.org/download/' + encodeURIComponent(t.item) + '/' + f.name.split('/').map(encodeURIComponent).join('/');
      return { ...t, item: '', title: f.title || f.name.replace(/\.mp3$/i, ''), play: u, file: u };
    });
    if (!tracks.length) return toast('No MP3 files in this item');
    const at = found.indexOf(t);
    if (at >= 0) found.splice(at, 1, ...tracks);
    drawFound();
  } catch (e) {
    toast('Could not load the tracks');
  }
}

async function getTrack(t, btn) {
  btn.disabled = true;
  btn.textContent = 'Downloading\u2026';
  try {
    const r = await fetch(t.file);
    if (!r.ok) throw 0;
    const b = await r.blob();
    if (/^text\/|json|xml/.test(b.type)) throw 0;
    const name = (t.artist + ' - ' + t.title).replace(/[\\/:*?"<>|]/g, ' ').slice(0, 120) + '.mp3';
    if (!await add([new File([b], name, { type: 'audio/mpeg' })])) throw 0;
    btn.textContent = 'Saved';
  } catch (e) {
    btn.disabled = false;
    btn.textContent = 'Download';
    $('#dstat').textContent = 'The site blocked saving inside the player. Open the source link, download there, then use Add songs.';
  }
}

$('#dres').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.play) return playOnline(found[d.play]);
  if (d.open) { b.disabled = true; openItem(+d.open).finally(() => { b.disabled = false; }); }
  else if (d.get) getTrack(found[d.get], b);
};

$('#dgo').onclick = () => {
  const v = $('#dlink').value.trim();
  if (!v) return;
  if (/^https?:\/\//i.test(v)) fetchLink(v);
  else searchMusic(v);
};
$('#dlink').addEventListener('keydown', e => { if (e.key === 'Enter') $('#dgo').click(); });

/* Scrollbar & Quick Scroll */
function sbUpd() {
  const v = $('.view.on'), b = $('#sbar');
  if (!v || !['v-home', 'v-dl'].includes(v.id) || v.scrollHeight <= v.clientHeight + 4) {
    b.style.display = 'none';
    return;
  }
  b.style.display = '';
  const th = Math.max(.08, v.clientHeight / v.scrollHeight), i = b.firstElementChild;
  i.style.height = th * 100 + '%';
  i.style.transform = `translateY(${v.scrollTop / (v.scrollHeight - v.clientHeight) * (b.clientHeight - i.clientHeight)}px)`;
}
['#v-home', '#v-dl'].forEach(z => $(z).addEventListener('scroll', sbUpd));
$('#qtop').onclick = () => $('.view.on').scrollTo({ top: 0, behavior: 'smooth' });
$('#qbot').onclick = () => { const v = $('.view.on'); v.scrollTo({ top: v.scrollHeight, behavior: 'smooth' }); };

/* Player Overlay Sheet & Navigation */
const PN = $('#v-player'), WR = $('#pwrap');
let pOpen = false, base = 'home';
const pH = () => WR.clientHeight || innerHeight;

function layoutP() {
  const n = $('#nav');
  if (!WR) return;
  WR.style.bottom = n.offsetHeight + (parseFloat(getComputedStyle($('#app')).paddingBottom) || 0) + 'px';
  const u = parseFloat(root.getPropertyValue('--u')) || 1;
  const h = (WR.clientHeight || innerHeight) - (parseFloat(getComputedStyle(PN).paddingTop) || 0);
  const reserve = (showPVol ? 426 : 380) * u;
  root.setProperty('--art', Math.max(150 * u, Math.min(308 * u, h - reserve)) + 'px');
  PN.classList.toggle('scr', h < 535 * u);
}

function navMark(v) {
  $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  $$('#drawer button[data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === v));
}

function openPlayer() {
  pOpen = true;
  PN.style.transition = '';
  PN.style.transform = '';
  PN.style.opacity = '';
  PN.style.visibility = '';
  PN.classList.add('open');
  navMark('player');
  closeDrawer();
  layoutP();
  applyPlayerTheme();
  syncNavToPlayer();
}

function closePlayer() {
  if (!pOpen && !PN.classList.contains('open')) {
    PN.style.transform = '';
    clearNavTheme();
    return;
  }
  pOpen = false;
  PN.style.transition = '';
  PN.style.transform = '';
  PN.style.opacity = '';
  PN.classList.remove('open');
  clearNavTheme();
  navMark(base);
  setTimeout(() => { if (!pOpen) PN.style.visibility = ''; }, 340);
}

function show(v) {
  if (v === 'player') { openPlayer(); return; }
  base = v;
  closePlayer();
  $$('.view').forEach(x => { if (x.id !== 'v-player') x.classList.toggle('on', x.id === 'v-' + v); });
  navMark(v);
  $('#head').style.display = v === 'home' && !open ? '' : 'none';
  $('#mini').style.display = '';
  if (v === 'settings') {
    $('#wst').textContent = $('#wall').style.backgroundImage ? 'Custom wallpaper is active' : 'Default wallpaper is active';
    updClearSub();
  }
  if (v === 'user') userEd();
  closeDrawer();
  layoutP();
  requestAnimationFrame(sbUpd);
}

$('#nav').onclick = e => { const b = e.target.closest('button'); if (b) show(b.dataset.v); };
$('#mrow').onclick = () => openPlayer();

/* Sidebar Drawer + LIVE TOUCH DRAG to Open & Close */
const DR = $('#drawer'), SC = $('#scrim'), APP = $('#app');

function openDrawer() {
  drawerOpen = true;
  DR.style.transition = '';
  DR.style.transform = '';
  SC.style.transition = '';
  SC.style.opacity = '';
  SC.style.pointerEvents = '';
  DR.classList.add('on');
  SC.classList.add('on');
}

function closeDrawer() {
  drawerOpen = false;
  DR.style.transition = '';
  DR.style.transform = '';
  SC.style.transition = '';
  SC.style.opacity = '';
  SC.style.pointerEvents = '';
  DR.classList.remove('on');
  SC.classList.remove('on');
}

$('#menuBtn').onclick = $('#pmenu').onclick = openDrawer;
$('#drawer').onclick = e => {
  const b = e.target.closest('[data-go]');
  if (b) { open = null; show(b.dataset.go); render(); }
};

{
  let dg = null;
  const dw = () => DR.offsetWidth || 300;

  APP.addEventListener('pointerdown', e => {
    if (e.button > 0 || $('#sheet').classList.contains('on') || $('#pop').classList.contains('on') || $('#lyr').classList.contains('full')) return;
    const ar = APP.getBoundingClientRect(), relX = e.clientX - ar.left;
    if (!drawerOpen) {
      if (relX > 36 || e.target.closest('.sk,.vs,#vbox,#ucard,input,textarea')) return;
      dg = { mode: 'open', id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lt: Date.now(), vx: 0, locked: false, prog: 0 };
    } else {
      if (!e.target.closest('#drawer,#scrim')) return;
      dg = { mode: 'close', id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lt: Date.now(), vx: 0, locked: false, prog: 1, onScrim: !!e.target.closest('#scrim') };
    }
  });

  window.addEventListener('pointermove', e => {
    if (!dg || e.pointerId !== dg.id) return;
    const dx = e.clientX - dg.x, dy = e.clientY - dg.y;
    if (!dg.locked) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { dg = null; return; }
      const want = dg.mode === 'open' ? dx > 8 : dx < -8;
      if (want && Math.abs(dx) > Math.abs(dy) * 1.1) {
        dg.locked = true;
        drawerDragging = true;
        DR.style.transition = 'none';
        SC.style.transition = 'none';
        SC.style.pointerEvents = 'auto';
        clearTimeout(lp);
      } else return;
    }
    const W = dw(), now = Date.now();
    const x = dg.mode === 'open' ? Math.min(0, Math.max(-W, -W + dx)) : Math.min(0, Math.max(-W, dx));
    dg.prog = Math.min(1, Math.max(0, 1 + x / W));
    dg.vx = (e.clientX - dg.lastX) / Math.max(1, now - dg.lt);
    dg.lastX = e.clientX;
    dg.lt = now;
    DR.style.transform = `translateX(${x}px)`;
    SC.style.opacity = String(dg.prog);
  });

  const endDrag = e => {
    if (!dg || (e.pointerId != null && e.pointerId !== dg.id)) return;
    const was = dg;
    dg = null;
    if (was.locked) {
      drawerDragging = false;
      const shouldOpen = was.mode === 'open'
        ? (was.prog > .32 || was.vx > .35)
        : (was.prog > .68 && was.vx > -.35);
      shouldOpen ? openDrawer() : closeDrawer();
    } else if (was.mode === 'close' && was.onScrim) {
      closeDrawer();
    }
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
}

/* Swipe Up From Mini Player -> Live Sheet Drag */
{
  const mini = $('#mini');
  let d = null;
  mini.addEventListener('pointerdown', e => {
    if (pOpen || drawerOpen) return;
    d = { id: e.pointerId, x: e.clientX, y: e.clientY, m: 0, last: e.clientY, lt: Date.now(), v: 0, pos: pH() };
  });
  mini.addEventListener('pointermove', e => {
    if (d && e.pointerType === 'mouse' && !e.buttons) return end();
    if (!d || e.pointerId !== d.id || drawerDragging) return;
    const dx = e.clientX - d.x, dy = d.y - e.clientY;
    if (!d.m) {
      if (dy > 8 && Math.abs(dy) > Math.abs(dx) * 1.1) {
        d.m = 1;
        try { mini.setPointerCapture(d.id); } catch (x) {}
        PN.style.visibility = 'visible';
        PN.style.transition = 'none';
      } else if (Math.abs(dx) > 10) d.m = 2;
    }
    if (d.m === 1) {
      const H = pH();
      d.pos = Math.min(H, Math.max(0, H - dy));
      const prog = 1 - d.pos / H;
      PN.style.transform = `translateY(${Math.round(d.pos * .35)}px)`;
      PN.style.opacity = String(prog);
      const n = Date.now();
      d.v = (d.last - e.clientY) / Math.max(1, n - d.lt);
      d.last = e.clientY;
      d.lt = n;
    }
  });
  const end = () => {
    if (!d) return;
    if (d.m === 1) {
      if (d.pos < pH() * .72 || d.v > .38) openPlayer();
      else {
        PN.style.transition = '';
        PN.style.transform = '';
        PN.style.opacity = '';
        setTimeout(() => { if (!pOpen) PN.style.visibility = ''; }, 340);
      }
    }
    d = null;
  };
  mini.addEventListener('pointerup', end);
  mini.addEventListener('pointercancel', end);
}

/* Swipe Down on Player to Close + Hold Artwork to Adjust Volume */
{
  let d = null;
  const hideV = () => { clearTimeout(vh); vh = setTimeout(() => vb.classList.remove('on'), 900); };
  PN.addEventListener('pointerdown', e => {
    if (!pOpen || drawerOpen || e.target.closest('.sk,.vs,#vbox,#lyr,input,textarea,#tbar,.prs')) return;
    if (PN.classList.contains('scr') && !e.target.closest('.phead,#bigArt')) return;
    const ar = APP.getBoundingClientRect();
    if (e.clientX - ar.left <= 36) return;
    d = { noSwipe: PN.classList.contains('scr') && !e.target.closest('.phead'), id: e.pointerId, x: e.clientX, y: e.clientY, m: 0, last: e.clientY, lt: Date.now(), v: 0, dy: 0 };
    if (e.target.closest('#bigArt')) {
      d.t = setTimeout(() => {
        if (d && !d.m) {
          d.m = 3;
          d.v0 = audio.volume;
          navigator.vibrate && navigator.vibrate(12);
          clearTimeout(vh);
          vtr.style.height = audio.volume * 100 + '%';
          vb.classList.add('on');
          try { PN.setPointerCapture(d.id); } catch (x) {}
        }
      }, 360);
    }
  });
  PN.addEventListener('pointermove', e => {
    if (d && e.pointerType === 'mouse' && !e.buttons) return end();
    if (!d || e.pointerId !== d.id || drawerDragging) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.m) {
      if (dy > 10 && dy > Math.abs(dx) * 1.2 && !d.noSwipe) {
        clearTimeout(d.t);
        d.m = 1;
        try { PN.setPointerCapture(d.id); } catch (x) {}
        PN.style.transition = 'none';
      } else if (Math.hypot(dx, dy) > 10) clearTimeout(d.t);
    }
    if (d.m === 1) {
      d.dy = Math.max(0, dy);
      const prog = Math.min(1, d.dy / (pH() * .45));
      PN.style.transform = `translateY(${Math.round(d.dy * .45)}px)`;
      PN.style.opacity = String(1 - prog);
      const n = Date.now();
      d.v = (e.clientY - d.last) / Math.max(1, n - d.lt);
      d.last = e.clientY;
      d.lt = n;
    } else if (d.m === 3) {
      const tr = vb.firstElementChild.getBoundingClientRect().height || 180;
      const v = Math.min(1, Math.max(0, d.v0 - dy / tr));
      audio.volume = v;
      vtr.style.height = v * 100 + '%';
    }
  });
  const end = () => {
    if (!d) return;
    clearTimeout(d.t);
    if (d.m === 1) {
      if (d.dy > pH() * .22 || d.v > .42) closePlayer();
      else { PN.style.transition = ''; PN.style.transform = ''; PN.style.opacity = ''; }
    } else if (d.m === 3) hideV();
    d = null;
  };
  PN.addEventListener('pointerup', end);
  PN.addEventListener('pointercancel', end);
  // Once the hold has opened volume, the finger must not scroll the player
  PN.addEventListener('touchmove', e => { if (d && d.m === 3) e.preventDefault(); }, { passive: false });
  // Stop the browser's own long-press menu (save image) and image dragging
  ['contextmenu', 'dragstart', 'selectstart'].forEach(n => $('#bigArt').addEventListener(n, e => e.preventDefault()));
}

/* Viewport Fit & Swipeable Home Tabs */
const fitH = () => {
  const h = window.visualViewport ? visualViewport.height : innerHeight;
  root.setProperty('--vh', Math.round(h) + 'px');
  fit();
  layoutP();
  scrollTo(0, 0);
  closePop();
  requestAnimationFrame(sbUpd);
};
fitH();
addEventListener('resize', fitH);
addEventListener('orientationchange', () => setTimeout(fitH, 250));
addEventListener('scroll', () => scrollTo(0, 0));
if (window.visualViewport) {
  visualViewport.addEventListener('resize', fitH);
  visualViewport.addEventListener('scroll', () => scrollTo(0, 0));
}

const TABS = ['songs', 'playlists', 'albums', 'folders', 'artists'];
function centerTab() {
  const st = $('#tabs'), b = $('.tab.on');
  if (!b) return;
  const r = b.getBoundingClientRect(), sr = st.getBoundingClientRect();
  const dx = (r.left + r.width / 2) - (sr.left + sr.width / 2);
  st.scrollBy ? st.scrollBy({ left: dx, behavior: 'smooth' }) : st.scrollLeft += dx;
}
function setTab(t, dir) {
  if (t === tab && !open && !dir) return;
  tab = t; open = null; sel.clear();
  $$('.tab').forEach(x => x.classList.toggle('on', x.dataset.t === t));
  render();
  centerTab();
  if (dir) {
    const L = $('#list');
    L.style.transition = 'none';
    L.style.transform = 'translateX(' + dir * 44 + 'px)';
    L.style.opacity = '.25';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      L.style.transition = 'transform .24s cubic-bezier(.2,.85,.25,1),opacity .22s';
      L.style.transform = '';
      L.style.opacity = '';
    }));
  }
}
$('#tabs').onclick = e => { const b = e.target.closest('.tab'); if (b) setTab(b.dataset.t); };

{
  const V = $('#v-home'), L = $('#list');
  let d = null;
  V.addEventListener('pointerdown', e => {
    if (open || sel.size || drawerOpen || e.target.closest('.dots')) return;
    const ar = APP.getBoundingClientRect();
    if (e.clientX - ar.left <= 36) return;
    d = { id: e.pointerId, x: e.clientX, y: e.clientY, m: 0, v: 0, dx: 0, last: e.clientX, lt: Date.now() };
  });
  V.addEventListener('pointermove', e => {
    if (d && e.pointerType === 'mouse' && !e.buttons) return end();
    if (!d || e.pointerId !== d.id || drawerDragging) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.m) {
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        d.m = 1;
        try { V.setPointerCapture(d.id); } catch (x) {}
        L.style.transition = 'none';
        clearTimeout(lp);
      } else if (Math.abs(dy) > 12) d.m = 2;
    }
    if (d.m === 1) {
      const i = TABS.indexOf(tab), edge = (dx > 0 && i === 0) || (dx < 0 && i === TABS.length - 1);
      L.style.transform = 'translateX(' + dx * (edge ? .22 : .65) + 'px)';
      L.style.opacity = String(1 - Math.min(.45, Math.abs(dx) / V.clientWidth));
      const n = Date.now();
      d.v = (e.clientX - d.last) / Math.max(1, n - d.lt);
      d.last = e.clientX;
      d.lt = n;
      d.dx = dx;
    }
  });
  const end = () => {
    if (!d) return;
    if (d.m === 1) {
      const i = TABS.indexOf(tab);
      const go = Math.abs(d.dx) > V.clientWidth * .2 || Math.abs(d.v) > .45;
      const dir = d.dx < 0 ? 1 : -1, j = i + dir;
      if (go && j >= 0 && j < TABS.length) setTab(TABS[j], dir);
      else { L.style.transition = 'transform .22s ease,opacity .22s'; L.style.transform = ''; L.style.opacity = ''; }
    }
    d = null;
  };
  V.addEventListener('pointerup', end);
  V.addEventListener('pointercancel', end);
}
setTimeout(centerTab, 80);

/* User Profile: Drawer Card + User Editor */
let usr = { name: '', blob: null, tall: 1, z: 1, x: 0, y: 0 }, uImg = '', tmp = null, tmpUrl = '';
const imgSt = (el, u) => { el.style.transform = 'translate(' + u.x * 100 + '%,' + u.y * 100 + '%) scale(' + u.z + ')'; };

function drawUser() {
  const im = $('#dimg');
  $('#dcard').style.height = usr.tall ? 'calc(var(--u)*224)' : 'calc(var(--u)*142)';
  if (uImg) { im.src = uImg; im.style.display = ''; imgSt(im, usr); }
  else im.style.display = 'none';
  $('#dname').textContent = usr.name || 'Your name';
  applyDrawerTheme();
}

const clampP = () => {
  const m = (tmp.z - 1) / 2;
  tmp.x = Math.max(-m, Math.min(m, tmp.x));
  tmp.y = Math.max(-m, Math.min(m, tmp.y));
};
const zset = mkSlider($('#uzoom'), 100, 300, 100, v => { tmp.z = v / 100; clampP(); imgSt($('#uimg'), tmp); });

function userEd() {
  tmp = { ...usr };
  tmpUrl = uImg;
  $('#uname').value = usr.name || '';
  $('#un2').textContent = usr.name || 'Your name';
  const im = $('#uimg');
  if (tmpUrl) { im.src = tmpUrl; im.style.display = ''; }
  else im.style.display = 'none';
  $('#ucard').classList.toggle('std', !tmp.tall);
  $$('#utall .chip').forEach(c => c.classList.toggle('on', (+c.dataset.t === 1) === !!tmp.tall));
  zset(tmp.z * 100);
  imgSt(im, tmp);
}

$('#uname').oninput = e => { $('#un2').textContent = e.target.value || 'Your name'; };
$('#utall').onclick = e => {
  const c = e.target.closest('.chip');
  if (!c || !tmp) return;
  tmp.tall = +c.dataset.t;
  $('#ucard').classList.toggle('std', !tmp.tall);
  $$('#utall .chip').forEach(x => x.classList.toggle('on', x === c));
};
$('#uin').onchange = e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f || !tmp) return;
  tmp.blob = f;
  if (tmpUrl && tmpUrl !== uImg) URL.revokeObjectURL(tmpUrl);
  tmpUrl = URL.createObjectURL(f);
  const im = $('#uimg');
  im.src = tmpUrl;
  im.style.display = '';
  tmp.z = 1; tmp.x = tmp.y = 0;
  zset(100);
  imgSt(im, tmp);
};
$('#urst').onclick = () => {
  if (!tmp) return;
  tmp.z = 1; tmp.x = tmp.y = 0;
  zset(100);
  imgSt($('#uimg'), tmp);
};

{
  const c = $('#ucard');
  let q = null;
  c.addEventListener('pointerdown', e => {
    if (!tmp || e.target.closest('.cam')) return;
    q = { x: e.clientX, y: e.clientY, ox: tmp.x, oy: tmp.y };
    try { c.setPointerCapture(e.pointerId); } catch (x) {}
  });
  c.addEventListener('pointermove', e => {
    if (!q) return;
    const r = c.getBoundingClientRect();
    tmp.x = q.ox + (e.clientX - q.x) / r.width;
    tmp.y = q.oy + (e.clientY - q.y) / r.height;
    clampP();
    imgSt($('#uimg'), tmp);
  });
  c.addEventListener('pointerup', () => { q = null; });
  c.addEventListener('pointercancel', () => { q = null; });
}

$('#usave').onclick = () => {
  if (!tmp) return;
  usr = { ...tmp, name: $('#uname').value.trim() };
  if (uImg && uImg !== tmpUrl) URL.revokeObjectURL(uImg);
  uImg = tmpUrl;
  db('kv', 'readwrite', x => x.put(usr, 'user'));
  drawUser();
  toast('Profile saved');
  show('home');
};
$('#uback').onclick = () => show('home');
$('#dedit').onclick = e => { e.stopPropagation(); closeDrawer(); show('user'); };

/* Boot */
(async () => {
  const s = await db('songs', 'readonly', x => x.getAll()) || [];
  const stale = s.filter(t => 'url' in t || 'curl' in t || t.dur === 0);
  stale.forEach(t => { if (!t.dur) delete t.dur; });
  s.forEach(prep);
  lib = s.concat(lib.filter(n => !s.some(o => o.id === n.id)));

  // One-time-safe migration: remove obsolete runtime URLs from older records.
  // The actual audio Blobs remain untouched in IndexedDB.
  if (stale.length) {
    await db('songs', 'readwrite', store => {
      stale.forEach(track => store.put(songRecord(track)));
    });
  }

  const p = await db('kv', 'readonly', x => x.get('pl'));
  if (Array.isArray(p) && p.length) pls = p;
  pls[0].n = 'Liked Songs';

  const z = await db('kv', 'readonly', x => x.get('st'));
  if (z) stats = z;

  const ac = await db('kv', 'readonly', x => x.get('acc'));
  if (ac) { accMode = ac.m; cust = ac.c; setMode(accMode, false); }

  const dy = await db('kv', 'readonly', x => x.get('dyn'));
  if (typeof dy === 'boolean') { dynColors = dy; $('#sdyn').checked = dy; }

  const pv = await db('kv', 'readonly', x => x.get('pvol'));
  if (typeof pv === 'boolean') { showPVol = pv; $('#spvol').checked = pv; $('#vrow').classList.toggle('hide', !pv); }

  const w = await db('kv', 'readonly', x => x.get('wall'));
  if (w) wall(w, false);

  const u = await db('kv', 'readonly', x => x.get('user'));
  if (u) { usr = u; uImg = u.blob ? URL.createObjectURL(u.blob) : ''; drawUser(); }

  render();
  updClearSub();
  if (lib.length) setCur(lib[0].id, false);
  else ui();

  setTimeout(() => lib.forEach((t, i) => setTimeout(() => getDur(t), i * 25)), 1400);
})();

drawUser();
render();
show('home');
ui();
setMode(accMode, false);

/* Long-press selects, so block the native context menu on rows */
$('#list').addEventListener('contextmenu', e => { if (e.target.closest('[data-id]')) e.preventDefault(); });

/* Escape closes the top-most layer */
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('#pop').classList.contains('on')) closePop();
  else if (shEl.classList.contains('on')) shEl.classList.remove('on');
  else if ($('#lyr').classList.contains('on')) closeLyrics();
  else if (drawerOpen) closeDrawer();
  else if (pOpen) closePlayer();
});


// block inspection
/* Deterrent only: stops casual inspecting, not a determined person */
addEventListener('contextmenu', e => {
  if (!e.target.closest('input,textarea')) e.preventDefault();
});
addEventListener('keydown', e => {
  const k = e.code, mod = e.ctrlKey || e.metaKey;
  const devtools = mod && (e.shiftKey || e.altKey) && ['KeyI', 'KeyJ', 'KeyC'].includes(k);
  const source = mod && ['KeyU', 'KeyS'].includes(k);
  if (k === 'F12' || devtools || source) e.preventDefault();
}, true);