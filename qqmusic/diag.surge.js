// diag.surge.js — 诊断: 记录所有 u6 请求的 url+body，找 GetSignInSummary
const url = String($request && $request.url || '');
const body = String($request && $request.body || '');
const rec = { t: new Date().toISOString().slice(11,19), url: url.slice(0,200), body: body.slice(0,120), has: /GetSignInSummary/.test(url + body) };
let all = [];
try { const old = $persistentStore.read('qqmusic_diag_all'); if (old) all = JSON.parse(old); } catch(e) {}
all.push(rec);
if (all.length > 40) all = all.slice(-40);
$persistentStore.write(JSON.stringify(all), 'qqmusic_diag_all');
$done({});
