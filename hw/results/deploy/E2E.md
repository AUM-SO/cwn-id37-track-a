# E2E (C1) · SiteGate บน GPU จริง

**เวลา:** 2026-12-22 (ช่วง `serve`) · เว็บบนเครื่องเรา `AI_MODE=gpu` · Dispatcher → SSH tunnel → NGINX `least_conn` :8080 บนเครื่องที่เช่า (instance `67244243` · ป้าย `hw-37a-qc99yz`) → upstream 8101–8104 (GPU 0) และ 8201–8204 (GPU 1) · โมเดล `best.pt`

**build-stamp ที่หน้าเว็บ:** `hw-37a-qc99yz · gpu · a47d4b4 · 2026-12-22T03:14:38.537Z · 67244243` · GIF: [`evidence/gif/gpu-e2e.gif`](../../evidence/gif/gpu-e2e.gif)

**รายการ:** 10 รายการแรกของ `ORDER` จากชุดวัดผลลับ ส่งผ่านหน้า `/submit` ของ `staff1` เป็น 1 ชุด

| ลำดับใน ORDER | id | data-seq | request_id | x_upstream | กลุ่ม GPU | สถานะ |
|---|---|---|---|---|---|---|
| 5 | d1cd63d5 | 1 | `86e66d9bf31ec8fab8c13dec008635a4` | 127.0.0.1:8101 | GPU 0 | INVALID |
| 6 | 61a0a599 | 2 | `253c4405a1601e3547c195d1d15bede5` | 127.0.0.1:8103 | GPU 0 | ALERT |
| 7 | eb62761f | 3 | `8a9b6d4c7cc03cd332deca161e9c6337` | 127.0.0.1:8203 | GPU 1 | OK |
| 8 | de4fcb3a | 4 | `fe23464bf0df2d0a5369c507eeddaab8` | 127.0.0.1:8201 | GPU 1 | INVALID |
| 9 | fab2bbcb | 5 | `60bd146eb91e9155678410058241d8ba` | 127.0.0.1:8104 | GPU 0 | INVALID |
| 1 | 3a5d910e | 6 | `38b0296bf8ed4ddab94335989abd1c14` | 127.0.0.1:8102 | GPU 0 | INVALID |
| 10 | 83f0a27e | 7 | `1d0983967627426c3100db69d10fcd73` | 127.0.0.1:8202 | GPU 1 | ALERT |
| 2 | f3da6a93 | 8 | `9419ed61952985901e315d9d705815b0` | 127.0.0.1:8204 | GPU 1 | ALERT |
| 3 | 6e3356a9 | 9 | `35454444409bd88e65ee7d3ab7e09784` | 127.0.0.1:8204 | GPU 1 | OK |
| 4 | 9e6ff953 | 10 | `a704376ea436edbc4fc4a469d28549f1` | 127.0.0.1:8202 | GPU 1 | ALERT |

GPU 0 = 4 รายการ · GPU 1 = 6 รายการ · ทุก `request_id` ตรวจกับ `results/serving/nginx_access.log` ได้ (K7)

หมายเหตุ: ความพยายามครั้งแรก (ก่อนตารางนี้) ได้ `ERROR` ทั้ง 10 รายการเพราะ SSH tunnel จากเครื่องเราไปเครื่องที่เช่าหลุด คำขอไม่ถึง NGINX จึงไม่มี `request_id` · เปิด tunnel ใหม่แล้ว reset และส่งชุดเดิมอีกครั้ง
