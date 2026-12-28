// Project check: npm run verify
const fs = require('fs'), path = require('path');
const f = path.join(__dirname, '..', 'www', 'index.html'); let bad = 0;
const ok = (c, m) => { console.log((c ? 'PASS  ' : 'FAIL  ') + m); if (!c) bad++; };
ok(fs.existsSync(f), 'www/index.html exists');
const h = fs.readFileSync(f, 'utf8');
ok(h.length > 1e6, 'app file is complete (' + (h.length / 1e6).toFixed(2) + ' MB)');
const scripts = [...h.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.trim());
let syntax = true; try { scripts.forEach(s => new Function(s)); } catch (e) { syntax = false; console.log(e.message); }
ok(scripts.length > 0 && syntax, 'JavaScript syntax valid (' + scripts.length + ' script block)');
ok(!/<(script|link|img)[^>]+(src|href)=["']https?:/i.test(h), 'no external scripts / stylesheets / images (works offline)');
['capacitor.config.json', 'package.json'].forEach(j => { try { JSON.parse(fs.readFileSync(path.join(__dirname, '..', j), 'utf8')); ok(true, j + ' is valid JSON'); } catch (e) { ok(false, j + ' invalid'); } });
['icon.png', 'splash.png'].forEach(r => ok(fs.existsSync(path.join(__dirname, '..', 'resources', r)), 'resources/' + r + ' present'));
process.exit(bad ? 1 : 0);
