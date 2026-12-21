# Bug Hunt (D5) · SiteGate

**รอบ:** 2026-12-22 · เว็บโหมดจำลองที่ตั้ง `BUG_MODE=1` ใน `hw/app/.env` แล้ว `docker compose up -d web` · รันชุดทดสอบเดียวกับ D4 ทั้ง 57 ข้อ โดยไม่แก้สคริปต์
**ผลดิบ:** [`evidence/bughunt/bughunt-list.txt`](evidence/bughunt/bughunt-list.txt) · [`evidence/bughunt/bughunt-results.json`](evidence/bughunt/bughunt-results.json) · GIF ของข้อที่ไม่ผ่านใน [`evidence/bughunt/`](evidence/bughunt/)

> ความโปร่งใส: `BUGS-SECRET.md` เขียนโดย session เดียวกับที่รันชุดทดสอบนี้ ชุดทดสอบเขียนตาม `TEST-PLAN.md` (ค่าขอบของทุกกติกา) ก่อนรัน และไม่มีข้อใดถูกเพิ่มหรือแก้หลังเปิด `BUG_MODE=1`

## ผล

ไม่ผ่าน **4 ข้อ จาก 57** (`BUG_MODE=0` ผ่าน 57/57) · จับได้ **3 กติกา จาก 3**

| กติกา | Test Case ที่จับได้ | ที่คาด | ที่ได้ | หลักฐาน |
|---|---|---|---|---|
| R2 (เส้น NM = 2) | TC-R2-3 `p5_nh0_nm2_nv0.jpg` | `ALERT` | `WARN` | [GIF](evidence/bughunt/TC-R2-3.gif) |
| R3 (เส้น 50%) | TC-R3-2 `p4_nh0_nm0_nv2.jpg` | `WARN` | `ALERT` | [GIF](evidence/bughunt/TC-R3-2.gif) |
| G6 (เส้น P + n = 200) | TC-G6-2 (ค้าง 170 ส่ง 30) · TC-G6-4 (เตรียมคิวถึง 200 ไม่ได้) | 201 รับ | 429 | [GIF](evidence/bughunt/TC-G6-2.gif) · [GIF](evidence/bughunt/TC-G6-4.gif) |

ข้อสังเกต: ค่าขอบอีก 2 จุดของแต่ละกติกายังผ่าน (TC-R2-2 · TC-R2-4 · TC-R3-1 · TC-R3-3 · TC-G6-1 · TC-G6-3) จึงจับได้เพราะมี Test Case ที่ค่าขอบพอดีเท่านั้น

## เทียบกับ BUGS-SECRET.md (เปิดหลังรัน)

| BUG | กติกา | จับได้ |
|---|---|---|
| BUG-01 | R2 NM = 2 | ✅ TC-R2-3 |
| BUG-02 | R3 50% พอดี | ✅ TC-R3-2 |
| BUG-03 | G6 P + n = 200 | ✅ TC-G6-2 |

จับได้ครบ 3 จาก 3 · ไม่มีข้อที่จับไม่ได้
