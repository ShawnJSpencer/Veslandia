// Veslandia runes: turns Latin text into runic script for signs, plaques and speech.
// Engine only. Words and translations live in lore.js (LORE.tongue); this file holds no story text.
// Younger Futhark (16 runes, long-branch) = everyday writing in AD 1000.
// Elder Futhark (24 runes) = the old script of the Long Night and Vesla's age (sacred, ancient).
(function (root) {
  // Longest keys first so 'th', 'ng', 'ei' are matched before single letters.
  const YOUNGER = {
    'th': 'ᚦ', 'þ': 'ᚦ', 'ð': 'ᚦ', 'ng': 'ᚾᚴ', 'ei': 'ᛅᛁ', 'au': 'ᛅᚢ', 'ey': 'ᛅᚢ', 'ck': 'ᚴ', 'ph': 'ᚠ', 'qu': 'ᚴᚢ',
    'a': 'ᛅ', 'á': 'ᛅ', 'æ': 'ᛅ', 'b': 'ᛒ', 'p': 'ᛒ', 'c': 'ᚴ', 'k': 'ᚴ', 'g': 'ᚴ', 'q': 'ᚴ', 'x': 'ᚴᛋ',
    'd': 'ᛏ', 't': 'ᛏ', 'e': 'ᛁ', 'é': 'ᛁ', 'i': 'ᛁ', 'í': 'ᛁ', 'j': 'ᛁ', 'y': 'ᚢ', 'ý': 'ᚢ',
    'f': 'ᚠ', 'v': 'ᚢ', 'w': 'ᚢ', 'u': 'ᚢ', 'ú': 'ᚢ', 'o': 'ᚬ', 'ó': 'ᚬ', 'ǫ': 'ᚬ', 'ø': 'ᚬ', 'ö': 'ᚬ', 'œ': 'ᚬ',
    'h': 'ᚼ', 'l': 'ᛚ', 'm': 'ᛘ', 'n': 'ᚾ', 'r': 'ᚱ', 's': 'ᛋ', 'z': 'ᛋ'
  };
  const ELDER = {
    'th': 'ᚦ', 'þ': 'ᚦ', 'ð': 'ᛞ', 'ng': 'ᛜ', 'ck': 'ᚲ', 'ph': 'ᚠ', 'qu': 'ᚲᚹ',
    'a': 'ᚨ', 'á': 'ᚨ', 'æ': 'ᚨ', 'b': 'ᛒ', 'p': 'ᛈ', 'c': 'ᚲ', 'k': 'ᚲ', 'g': 'ᚷ', 'q': 'ᚲ', 'x': 'ᚲᛊ',
    'd': 'ᛞ', 't': 'ᛏ', 'e': 'ᛖ', 'é': 'ᛖ', 'i': 'ᛁ', 'í': 'ᛁ', 'j': 'ᛃ', 'y': 'ᚢ', 'ý': 'ᚢ',
    'f': 'ᚠ', 'v': 'ᚹ', 'w': 'ᚹ', 'u': 'ᚢ', 'ú': 'ᚢ', 'o': 'ᛟ', 'ó': 'ᛟ', 'ǫ': 'ᛟ', 'ø': 'ᛟ', 'ö': 'ᛟ', 'œ': 'ᛟ',
    'h': 'ᚺ', 'l': 'ᛚ', 'm': 'ᛗ', 'n': 'ᚾ', 'r': 'ᚱ', 's': 'ᛊ', 'z': 'ᛉ'
  };
  const SEP = '᛫';          // single-dot word divider, as carved on runestones
  const STOP = '᛬';         // double-dot divider for sentence ends

  function translit(text, script) {
    const map = script === 'elder' ? ELDER : YOUNGER;
    const s = String(text || '').toLowerCase();
    let out = '', i = 0;
    while (i < s.length) {
      const two = s.substr(i, 2);
      if (two.length === 2 && map[two]) { out += map[two]; i += 2; continue; }
      const c = s[i];
      // Old Norse ending -r after a consonant (dalr, maðr, kemr) is carved with yr, as on real runestones
      if (script !== 'elder' && c === 'r' && /[^a-zà-ÿǫœ]|^$/.test(s[i + 1] || '') && /[bcdfghjklmnpqstvwxzðþ]/.test(s[i - 1] || '')) { out += 'ᛦ'; i++; continue; }
      if (map[c]) { if (!out.endsWith(map[c]) || map[c].length > 1) out += map[c]; } // same rune twice in a row is carved once, as on runestones
      else if (c === ' ' || c === '-' || c === '\n') { if (out && !out.endsWith(SEP) && !out.endsWith(STOP)) out += c === '\n' ? '\n' : SEP; }
      else if ('.!?;:'.includes(c)) { out = out.replace(new RegExp(SEP + '$'), ''); if (out && !out.endsWith(STOP)) out += STOP; }
      else if (/[0-9]/.test(c)) out += c;          // numbers stay as numerals
      // commas, quotes, apostrophes and anything else are dropped (runes had no such marks)
      i++;
    }
    return out.replace(new RegExp('[' + SEP + STOP + ']+$'), '').replace(new RegExp(SEP + '\\n', 'g'), '\n');
  }

  // Look up a curated Old Norse line for an English key; fall back to the English itself.
  // tongue = LORE.tongue (may be null). Returns { norse, runes, latin }.
  function render(english, opts) {
    opts = opts || {};
    const T = opts.tongue || (root.VESLANDIA_LORE && root.VESLANDIA_LORE.tongue) || null;
    const entry = T && T.phrases ? T.phrases[english] : null;
    const norse = entry ? entry.norse : english;
    const script = opts.script || (entry && entry.script) || 'younger';
    return { latin: english, norse, script, runes: translit(norse, script) };
  }

  // Twig runes (kvistrunor): a real Norse cipher. Each rune becomes one stave with
  // branches on the left = its group (aett), branches on the right = its place in the group.
  // Veslandia's Unlit use them so only the initiated can read their marks.
  const AETTIR = ['ᚠᚢᚦᚬᚱᚴ', 'ᚼᚾᛁᛅᛋ', 'ᛏᛒᛘᛚᛦ'];
  function twigCode(rune) {
    for (let a = 0; a < AETTIR.length; a++) { const p = [...AETTIR[a]].indexOf(rune); if (p >= 0) return [a + 1, p + 1]; }
    return null;
  }
  // Draws text as twig runes on a 2D canvas, centred on x, baseline y, staves h tall. Returns the width drawn.
  function drawTwig(ctx, text, x, y, h, col) {
    const runes = [...translit(text, 'younger')], step = h * 0.42, gap = h * 0.35;
    const codes = runes.map(r => (r === SEP || r === STOP || r === '\n') ? 'gap' : twigCode(r)).filter(Boolean);
    const width = codes.reduce((w, c) => w + (c === 'gap' ? gap : step), 0);
    let cx = x - width / 2 + step / 2;
    ctx.save(); ctx.strokeStyle = col || '#111'; ctx.lineWidth = Math.max(1, h * 0.09); ctx.lineCap = 'round';
    ctx.beginPath();
    for (const c of codes) {
      if (c === 'gap') { cx += gap; continue; }
      const [a, p] = c, top = y - h, b = h * 0.13, len = h * 0.22;
      ctx.moveTo(cx, y); ctx.lineTo(cx, top);
      for (let i = 0; i < a; i++) { const yy = top + b * (i + 1); ctx.moveTo(cx, yy); ctx.lineTo(cx - len, yy - len * 0.55); }
      for (let i = 0; i < p; i++) { const yy = top + b * (i + 1); ctx.moveTo(cx, yy); ctx.lineTo(cx + len, yy - len * 0.55); }
      cx += step;
    }
    ctx.stroke(); ctx.restore();
    return width;
  }

  // Rune rows in their traditional order, with the Latin sounds the engine maps to each rune (from YOUNGER / ELDER above).
  // Used by the Journal's rune tables and practice. Engine data only: rune names and meanings live in lore.js (LORE.tongue.runeNames).
  const ROWS = {
    younger: [['ᚠ','f'],['ᚢ','u, o, v, w'],['ᚦ','th'],['ᚬ','o'],['ᚱ','r'],['ᚴ','k, g'],['ᚼ','h'],['ᚾ','n'],
              ['ᛁ','i, e, j'],['ᛅ','a'],['ᛋ','s'],['ᛏ','t, d'],['ᛒ','b, p'],['ᛘ','m'],['ᛚ','l'],['ᛦ','-r (word end)']],
    elder:   [['ᚠ','f'],['ᚢ','u'],['ᚦ','th'],['ᚨ','a'],['ᚱ','r'],['ᚲ','k'],['ᚷ','g'],['ᚹ','w, v'],
              ['ᚺ','h'],['ᚾ','n'],['ᛁ','i'],['ᛃ','j'],['ᛇ','ei'],['ᛈ','p'],['ᛉ','z'],['ᛊ','s'],
              ['ᛏ','t'],['ᛒ','b'],['ᛖ','e'],['ᛗ','m'],['ᛚ','l'],['ᛜ','ng'],['ᛞ','d, ð'],['ᛟ','o']]
  };
  const FONT = "'Noto Sans Runic',sans-serif";
  let ready = false, tries = 0;
  // Until the font has loaded, isReady() is false and the game shows plain English (also when offline).
  function load() {
    if (ready || typeof document === 'undefined' || !document.fonts) return Promise.resolve(ready);
    return document.fonts.load("16px 'Noto Sans Runic'", 'ᚠᚢᚦ').then(f => {
      ready = !!(f && f.length);
      if (!ready && ++tries < 4) setTimeout(load, 2500);   // stylesheet may still be arriving on a slow connection
      return ready;
    }).catch(() => false);
  }

  const RUNES = { translit, render, load, drawTwig, twigCode, ROWS, FONT, SEP, STOP, isReady: () => ready };
  root.VESLANDIA_RUNES = RUNES;
  if (typeof module !== 'undefined' && module.exports) module.exports = RUNES;
})(typeof window !== 'undefined' ? window : globalThis);
