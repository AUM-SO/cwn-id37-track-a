#!/usr/bin/env node
// Exploratory probes for the charters in hw/test/CHARTERS.md (mock mode, web on :3430).
// Each probe prints EXPECTED before FOUND so EXPLORATION.md can quote it.  node hw/test/explore/probes.mjs
import { execSync } from 'node:child_process';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:3430';
const TK = { 'X-Test-Key': 'hw-test-key', 'content-type': 'application/json' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const jpg = (n = 64) => { const b = Buffer.alloc(n); b[0] = 0xff; b[1] = 0xd8; b[2] = 0xff; return b; };
const png = (n = 64) => { const b = Buffer.alloc(n); Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(b); return b; };
const post = (p, body) => fetch(BASE + p, { method: 'POST', headers: TK, body: JSON.stringify(body ?? {}) });
async function login(u) {
  const r = await fetch(`${BASE}/api/login`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username: u, password: 'Hw-test-pass' }) });
  return (r.headers.get('set-cookie') || '').split(';')[0];
}
async function submit(cookie, files, urgent = false) {
  const fd = new FormData();
  for (const [name, bytes, type] of files) fd.append('files', new Blob([bytes], { type: type || 'image/jpeg' }), name);
  if (urgent) fd.set('urgent', '1');
  const r = await fetch(`${BASE}/api/batches`, { method: 'POST', headers: { cookie }, body: fd });
  return { status: r.status, body: await r.json().catch(() => ({})) };
}
async function rows(cookie) {
  const html = await (await fetch(`${BASE}/results`, { headers: { cookie } })).text();
  return [...html.matchAll(/<tr[^>]*data-testid="result-row"[^>]*>/g)].map((m) =>
    Object.fromEntries([...m[0].matchAll(/data-([a-z-]+)="([^"]*)"/g)].map((x) => [x[1], x[2]])));
}
async function settle(cookie, n) { for (let i = 0; i < 120; i++) { const r = await rows(cookie); if (r.length >= n && r.every((x) => ['OK', 'WARN', 'ALERT', 'INVALID', 'ERROR'].includes(x.status))) return r; await sleep(500); } return rows(cookie); }
const say = (ch, exp, found) => console.log(`${ch} | EXPECTED: ${exp} | FOUND: ${found}`);

await post('/api/test/reset');
const s1 = await login('staff1');

// CH-1 batch edges
let r = await submit(s1, [['GATE.JPG', jpg()]]);
say('CH-1a ชื่อไฟล์นามสกุลตัวใหญ่ .JPG', 'รับ (นามสกุลไม่สนตัวพิมพ์)', `HTTP ${r.status}`);
r = await submit(s1, [['p3_nh0_nm0_nv0.jpg', png()]]);
say('CH-1b ไฟล์ .jpg ที่ไส้เป็น PNG', 'รับหรือปฏิเสธอย่างมีเหตุผล (ไม่ 500)', `HTTP ${r.status} ${r.body.message ?? ''}`);
r = await submit(s1, [['empty.jpg', Buffer.alloc(0)]]);
say('CH-1c ไฟล์ 0 ไบต์', 'ปฏิเสธทั้งชุด 400', `HTTP ${r.status}`);
r = await submit(s1, Array.from({ length: 6 }, (_, i) => [`u${i}.jpg`, jpg()]), true);
say('CH-1d ชุดด่วน 6 ภาพ', '400 พร้อมข้อความ', `HTTP ${r.status} "${r.body.message ?? ''}"`);
r = await submit(s1, [['ภาพประตู.jpg', jpg()]]);
say('CH-1e ชื่อไฟล์ภาษาไทย', 'รับและแสดงชื่อเดิมใน data-item', `HTTP ${r.status} · data-item="${(await settle(s1, 3)).find((x) => x.item.includes('ประตู'))?.item ?? '?'}"`);

// CH-2 dispatcher order
await post('/api/test/reset');
await post('/api/test/dispatcher', { paused: true });
await submit(s1, Array.from({ length: 5 }, (_, i) => [`p3_nh0_nm0_nv0_x${i}.jpg`, jpg()]), true);
await submit(s1, Array.from({ length: 3 }, (_, i) => [`p3_nh0_nm0_nv0_y${i}.jpg`, jpg()]), true);
await post('/api/test/dispatcher', { paused: false });
let rs = (await settle(s1, 8)).sort((a, b) => a.seq - b.seq);
say('CH-2a ด่วนล้วน 8 รายการ ไม่มีปกติรอ', 'ด่วนติดกันได้ไม่จำกัด data-seq 1..8', `seq=${rs.map((x) => x.seq).join(',')}`);
await post('/api/test/reset');
await submit(s1, [['p2_nh0_nm0_nv0_fail2.jpg', jpg()]], true);
rs = await settle(s1, 1);
say('CH-2b fail2 ในชุดด่วน', 'OK attempts=3', `${rs[0].status} attempts=${rs[0].attempts}`);

// CH-3 override + report
await post('/api/test/reset');
await submit(s1, [['p5_nh1_nm0_nv0.jpg', jpg()], ['p3_nh0_nm0_nv0.jpg', jpg()]]);
await settle(s1, 2);
const rv = await login('reviewer1');
const rep = async () => (await (await fetch(`${BASE}/report`, { headers: { cookie: rv } })).text()).match(/data-unit="U1"[^>]*data-ok-rate="([^"]+)"/)?.[1];
say('CH-3a รายงานก่อนแก้ (OK 1 · ALERT 1)', 'ok-rate 50.0', `ok-rate ${await rep()}`);
const csv = await (await fetch(`${BASE}/api/report?format=csv`, { headers: { cookie: rv } })).text();
say('CH-3b CSV วันนี้', 'มี U1 และ U2 ตรงหน้าเว็บ', csv.trim().split('\n').slice(1).join(' / '));
const csvStaff = await fetch(`${BASE}/api/report?format=csv`, { headers: { cookie: s1 }, redirect: 'manual' });
say('CH-4a staff1 ดาวน์โหลด CSV ตรง', 'ถูกปฏิเสธ (401/403/redirect)', `HTTP ${csvStaff.status}`);

// CH-4 access
const ad = await login('admin1');
const adRes = await fetch(`${BASE}/results`, { headers: { cookie: ad }, redirect: 'manual' });
say('CH-4b admin1 เปิด /results', 'redirect /login หรือ 403', `HTTP ${adRes.status} ${adRes.headers.get('location') ?? ''}`);
const noKey = await fetch(`${BASE}/api/test/reset`, { method: 'POST' });
say('CH-4c test API ไม่มี key', '403', `HTTP ${noKey.status}`);
const anon = await fetch(`${BASE}/api/batches`, { method: 'POST', body: new FormData() });
say('CH-4d ส่งงานโดยไม่ล็อกอิน', '401', `HTTP ${anon.status}`);

// CH-5 failover + telemetry
await post('/api/test/reset');
execSync('docker stop app-mock-ai-1-1', { stdio: 'ignore' });
await submit(s1, Array.from({ length: 10 }, (_, i) => [`p3_nh0_nm0_nv0_f${i}.jpg`, jpg()]));
rs = await settle(s1, 10);
const tel = await (await fetch(`${BASE}/telemetry`, { headers: { cookie: ad } })).text();
const ups = [...tel.matchAll(/data-testid="upstream-row"[^>]*/g)].map((m) => m[0].match(/data-upstream="([^"]+)"[^>]*data-state="([^"]+)"/)?.slice(1).join('=')).join(' · ');
execSync('docker start app-mock-ai-1-1', { stdio: 'ignore' });
say('CH-5a หยุด mock-ai-1 แล้วส่ง 10', 'ไม่มี ERROR', `${rs.filter((x) => x.status === 'ERROR').length} ERROR · attempts max ${Math.max(...rs.map((x) => +x.attempts))}`);
say('CH-5b telemetry ระหว่างหยุด', 'upstream ที่หยุดเป็น down', ups);
await post('/api/test/reset');
