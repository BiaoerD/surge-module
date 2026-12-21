// diag.surge.js — 诊断: 记录 QQ音乐 u6 请求的完整 URL 与请求体
const url = $request && $request.url || '';
const body = $request && $request.body || '';
$persistentStore.write(String(url).slice(0, 2000), 'qqmusic_diag_url');
$persistentStore.write(String(body).slice(0, 3000), 'qqmusic_diag_body');
$persistentStore.write(String(new Date()), 'qqmusic_diag_time');
$done({});
