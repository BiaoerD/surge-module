// diag2.surge.js
const rec = {
  url: String($request && $request.url || '').slice(0,2000),
  method: String($request && $request.method || ''),
  body: String($request && $request.body || '').slice(0,1500),
  bodyLen: String($request && $request.body || '').length,
  headers: JSON.stringify($request && $request.headers || {}).slice(0,1500)
};
$persistentStore.write(JSON.stringify(rec), 'qqmusic_diag2_last');
$done({});
