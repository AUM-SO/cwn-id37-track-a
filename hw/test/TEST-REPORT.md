# Test Report · SiteGate (ข้อ 7 · แทร็ก A)

**รอบที่รายงาน:** 2026-12-22 · เว็บโหมดจำลองบนเครื่องเรา (`cd hw/app && cp .env.example .env && docker compose up -d --build`) · Playwright 1.64 (Chromium) รันใน container `multi-account` ไปที่ `http://host.docker.internal:3430` · 1 worker · `POST /api/test/reset` ก่อนทุกข้อ
**ชุดทดสอบ:** [`test/e2e/sitegate.spec.js`](e2e/sitegate.spec.js) · ผลดิบ: [`test/evidence/results.json`](evidence/results.json) · [`test/evidence/run.txt`](evidence/run.txt) · GIF ทุกข้อใน [`evidence/gif/`](../evidence/gif/) (10 fps · กว้าง 960 px · ≤ 20 วินาที · ≤ 3 MB · รวม 29 MB)

## สรุป

| รายการ | ผล |
|---|---|
| Test Case ทั้งหมด | 61 |
| ผ่าน | **61** |
| ไม่ผ่าน | 0 |
| Test Case ขั้นต่ำของโจทย์ 18 ข้อ | ผ่าน 18/18 |
| GIF ที่เปิดได้ | 61/61 |

## ผลรายข้อ

| รหัส | ทดสอบ | ผล | เวลา | หลักฐาน |
|---|---|---|---|---|
| TC-R1-1 | p5_nh0_nm0_nv0.jpg → OK | ผ่าน | 1.7 s | [GIF](../evidence/gif/TC-R1-1.gif) |
| TC-R1-2 | p5_nh1_nm0_nv0.jpg → ALERT | ผ่าน | 1.7 s | [GIF](../evidence/gif/TC-R1-2.gif) |
| TC-R1-3 | p5_nh2_nm0_nv0.jpg → ALERT | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-R1-3.gif) |
| TC-R2-1 | p5_nh0_nm0_nv0_b.jpg → OK | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-R2-1.gif) |
| TC-R2-2 | p5_nh0_nm1_nv0.jpg → WARN | ผ่าน | 1.5 s | [GIF](../evidence/gif/TC-R2-2.gif) |
| TC-R2-3 | p5_nh0_nm2_nv0.jpg → ALERT | ผ่าน | 1.5 s | [GIF](../evidence/gif/TC-R2-3.gif) |
| TC-R2-4 | p5_nh0_nm3_nv0.jpg → ALERT | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-R2-4.gif) |
| TC-R3-1 | p4_nh0_nm0_nv1.jpg → WARN | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-R3-1.gif) |
| TC-R3-2 | p4_nh0_nm0_nv2.jpg → WARN | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-R3-2.gif) |
| TC-R3-3 | p4_nh0_nm0_nv3.jpg → ALERT | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-R3-3.gif) |
| TC-R4-1 | p0_nh0_nm0_nv0.jpg → INVALID | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-R4-1.gif) |
| TC-R4-2 | p1_nh0_nm0_nv0.jpg → OK | ผ่าน | 1.5 s | [GIF](../evidence/gif/TC-R4-2.gif) |
| TC-R4-3 | p2_nh0_nm0_nv0.jpg → OK | ผ่าน | 1.5 s | [GIF](../evidence/gif/TC-R4-3.gif) |
| TC-R4-4 | p15_nh0_nm0_nv0.jpg → OK | ผ่าน | 1.5 s | [GIF](../evidence/gif/TC-R4-4.gif) |
| TC-R4-5 | p16_nh0_nm0_nv0.jpg → INVALID | ผ่าน | 1.5 s | [GIF](../evidence/gif/TC-R4-5.gif) |
| TC-R4-6 | p17_nh0_nm0_nv0.jpg → INVALID | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-R4-6.gif) |
| TC-PRI-1 | p16_nh1_nm0_nv0.jpg → INVALID | ผ่าน | 1.5 s | [GIF](../evidence/gif/TC-PRI-1.gif) |
| TC-MOCK-1 | gate.jpg → OK | ผ่าน | 1.5 s | [GIF](../evidence/gif/TC-MOCK-1.gif) |
| TC-PRI-2 | p5_nh0_nm1_nv3.jpg → ALERT | ผ่าน | 1.5 s | [GIF](../evidence/gif/TC-PRI-2.gif) |
| TC-AUTH-1 | ล็อกอินครบ 4 บัญชี | ผ่าน | 1.2 s | [GIF](../evidence/gif/TC-AUTH-1.gif) |
| TC-AUTH-2 | รหัสผิดเข้าไม่ได้ | ผ่าน | 0.6 s | [GIF](../evidence/gif/TC-AUTH-2.gif) |
| TC-HEALTH-1 | /api/health | ผ่าน | 0.4 s | [GIF](../evidence/gif/TC-HEALTH-1.gif) |
| TC-G1-1 | ชุดปกติ 29 ภาพ | ผ่าน | 2.6 s | [GIF](../evidence/gif/TC-G1-1.gif) |
| TC-G1-2 | ชุดปกติ 30 ภาพ | ผ่าน | 2.5 s | [GIF](../evidence/gif/TC-G1-2.gif) |
| TC-G1-3 | ชุดปกติ 31 ภาพ | ผ่าน | 0.8 s | [GIF](../evidence/gif/TC-G1-3.gif) |
| TC-G1-4 | ไม่เลือกไฟล์ | ผ่าน | 0.7 s | [GIF](../evidence/gif/TC-G1-4.gif) |
| TC-G2-1 | ภาพ 5242879 ไบต์ → รับ | ผ่าน | 2.6 s | [GIF](../evidence/gif/TC-G2-1.gif) |
| TC-G2-2 | ภาพ 5242880 ไบต์ → รับ | ผ่าน | 2.5 s | [GIF](../evidence/gif/TC-G2-2.gif) |
| TC-G2-3 | มีภาพ 5,242,881 ไบต์ในชุด → ปฏิเสธทั้งชุด | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-G2-3.gif) |
| TC-G2-4 | มีไฟล์ .gif ในชุด → ปฏิเสธทั้งชุด | ผ่าน | 0.7 s | [GIF](../evidence/gif/TC-G2-4.gif) |
| TC-G3-1 | ชุดด่วน 4 ภาพ | ผ่าน | 1.7 s | [GIF](../evidence/gif/TC-G3-1.gif) |
| TC-G3-2 | ชุดด่วน 5 ภาพ | ผ่าน | 1.7 s | [GIF](../evidence/gif/TC-G3-2.gif) |
| TC-G3-3 | ชุดด่วน 6 ภาพ | ผ่าน | 0.7 s | [GIF](../evidence/gif/TC-G3-3.gif) |
| TC-G4-1 | ลำดับด่วน 4 : 1 ด้วย data-seq | ผ่าน | 2.2 s | [GIF](../evidence/gif/TC-G4-1.gif) |
| TC-G5-1 | fail2 → OK หลังลอง 3 ครั้ง | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-G5-1.gif) |
| TC-G5-2 | poison → ERROR · รายการอื่นในชุดได้ผล | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-G5-2.gif) |
| TC-G6-1 | ค้าง 170 แล้วส่ง 29 (P+n = 199) | ผ่าน | 1.3 s | [GIF](../evidence/gif/TC-G6-1.gif) |
| TC-G6-2 | ค้าง 170 แล้วส่ง 30 (P+n = 200) | ผ่าน | 1.2 s | [GIF](../evidence/gif/TC-G6-2.gif) |
| TC-G6-3 | ค้าง 171 แล้วส่ง 30 (P+n = 201) | ผ่าน | 1.0 s | [GIF](../evidence/gif/TC-G6-3.gif) |
| TC-G6-4 | คิวปกติเต็ม 200 ชุดด่วนยังรับ | ผ่าน | 1.4 s | [GIF](../evidence/gif/TC-G6-4.gif) |
| TC-G8-1 | เหตุผล 9 ตัวอักษร → ปฏิเสธ | ผ่าน | 2.7 s | [GIF](../evidence/gif/TC-G8-1.gif) |
| TC-G8-2 | เหตุผล 10 ตัวอักษร → รับ | ผ่าน | 2.5 s | [GIF](../evidence/gif/TC-G8-2.gif) |
| TC-G8-3 | เหตุผล 11 ตัวอักษร → รับ | ผ่าน | 2.7 s | [GIF](../evidence/gif/TC-G8-3.gif) |
| TC-G8-4 | เหตุผลมีช่องว่างหัวท้าย (9 ตัวหลังตัด) → ปฏิเสธ | ผ่าน | 2.6 s | [GIF](../evidence/gif/TC-G8-4.gif) |
| TC-G9-1 | OK 9 + ALERT 1 → 90.0 ไม่แดง | ผ่าน | 1.9 s | [GIF](../evidence/gif/TC-G9-1.gif) |
| TC-G9-2 | OK 8 + ALERT 1 → 88.9 แดง | ผ่าน | 1.8 s | [GIF](../evidence/gif/TC-G9-2.gif) |
| TC-G9-3 | INVALID อย่างเดียว → NA | ผ่าน | 1.7 s | [GIF](../evidence/gif/TC-G9-3.gif) |
| TC-G9-4 | แก้ ALERT เป็น OK แล้วอัตราเปลี่ยน | ผ่าน | 2.8 s | [GIF](../evidence/gif/TC-G9-4.gif) |
| TC-G11-1 | CSV ตรงกับ report-row | ผ่าน | 1.8 s | [GIF](../evidence/gif/TC-G11-1.gif) |
| TC-G12-1 | staff2 ไม่เห็นรายการของ U1 | ผ่าน | 0.9 s | [GIF](../evidence/gif/TC-G12-1.gif) |
| TC-G12-2 | admin1 ส่งงานไม่ได้ | ผ่าน | 0.6 s | [GIF](../evidence/gif/TC-G12-2.gif) |
| TC-G12-3 | staff1 เปิด /telemetry ไม่ได้ | ผ่าน | 0.6 s | [GIF](../evidence/gif/TC-G12-3.gif) |
| TC-G12-4 | staff1 ไม่เห็นปุ่มแก้ผล | ผ่าน | 1.7 s | [GIF](../evidence/gif/TC-G12-4.gif) |
| TC-G10-1 | OK 62 + ALERT 7 → 89.9 แดง | ผ่าน | 3.6 s | [GIF](../evidence/gif/TC-G10-1.gif) |
| TC-G10-2 | OK 64 + ALERT 7 → 90.1 ไม่แดง | ผ่าน | 3.5 s | [GIF](../evidence/gif/TC-G10-2.gif) |
| TC-G12-5 | admin1 แก้ผลไม่ได้ | ผ่าน | 1.8 s | [GIF](../evidence/gif/TC-G12-5.gif) |
| TC-G12-6 | staff1 เปิดกล่องแก้ผลตรงไม่ได้ · สถานะไม่เปลี่ยน | ผ่าน | 1.6 s | [GIF](../evidence/gif/TC-G12-6.gif) |
| TC-LB-1 | ชุด 30 ภาพกระจาย 2 upstream | ผ่าน | 2.6 s | [GIF](../evidence/gif/TC-LB-1.gif) |
| TC-FO-1 | หยุด mock-ai-1 แล้ว 20 ภาพไม่เป็น ERROR | ผ่าน | 12.2 s | [GIF](../evidence/gif/TC-FO-1.gif) |
| TC-STAMP-1 | build-stamp ทุกหน้า | ผ่าน | 1.3 s | [GIF](../evidence/gif/TC-STAMP-1.gif) |
| TC-RES-1 | /results แสดง 330 แถวในหน้าเดียว ใหม่อยู่บน | ผ่าน | 20.8 s | [GIF](../evidence/gif/TC-RES-1.gif) |

## ข้อที่ไม่ผ่านระหว่างทางและการจัดสาเหตุ

รอบแรก (ก่อนแก้) ไม่ผ่าน 2 ข้อ · แก้แล้วรันใหม่ทั้งชุด ผ่าน 57/57 · หลังการตรวจไขว้ (D3) เพิ่ม 4 ข้อ รันทั้งชุดอีกรอบ ผ่าน 61/61 (ตารางข้างบนคือรอบหลังแก้)

| รหัส | อาการ | สาเหตุ | ประเภท | การแก้ |
|---|---|---|---|---|
| TC-G6-2 · TC-G6-3 (สลับกันล้ม) | `POST /api/test/reset` ตอบ 500 ก่อนเริ่มข้อ | `TRUNCATE` ใน reset ล็อกตารางคนละลำดับกับ Dispatcher ที่กำลังประมวลผล 200 รายการ ทำให้ PostgreSQL ตัดสินว่า deadlock (`40P01`) · ชุดทดสอบของผู้สอนเรียก reset ก่อนทุกข้อ จึงกระทบหมวด V ได้ | **เว็บผิด** | `web/app/api/test/reset/route.ts`: ล็อก `dispatcher_state` → `items` → `attempts` ตามลำดับเดียวกับ Dispatcher แล้วลองใหม่สูงสุด 5 ครั้งเมื่อเจอ `40P01` · รัน TC-G6 ซ้ำ 2 รอบไม่พบ 500 อีก |
| TC-G6-3 | ได้ 400 แทน 429 | แผนเดิมส่งชุด 31 รายการเพื่อให้ P + n = 201 แต่ชุด 31 รายการผิด G1 ก่อนถึง G6 จึงถูกปฏิเสธด้วย 400 ถูกต้องแล้ว | **แผนผิด** | เปลี่ยนเป็นค้างปกติ 171 แล้วส่ง 30 (P + n = 201) ใน `TEST-PLAN.md` และ `TEST-DATA.md` |
| TC-RES-1 | ได้ 429 ระหว่างเตรียม 330 รายการ | สคริปต์ส่ง 11 ชุดติดกันเร็วกว่าที่ Dispatcher ทำเสร็จ คิวปกติเกิน 200 จึงโดน G6 ถูกต้องตามกติกา | **สคริปต์ผิด** | รอให้แต่ละชุดเสร็จก่อนส่งชุดถัดไป |

## Exit Criteria

| # | เงื่อนไข | ผล | ผ่าน |
|---|---|---|---|
| 1 | ผ่าน ≥ 95% (≥ 58 จาก 61) รอบเดียว ไม่ retry | 61/61 = 100% | ✅ |
| 2 | Test Case ขั้นต่ำของโจทย์ผ่าน 100% | 18/18 | ✅ |
| 3 | "เว็บผิด" ที่เกี่ยวกับ R1–R4 หรือ G1–G8 คงค้าง = 0 | 0 (deadlock ของ reset แก้แล้ว) | ✅ |
| 4 | ทุก Test Case มี GIF | 61/61 | ✅ |

**ข้อสรุป:** ผ่าน Exit Criteria ครบ 4 ข้อ เว็บโหมดจำลองส่งมอบได้

## ข้อจำกัดของรอบนี้

- TC-LB-1 ตรวจการกระจายงานจาก `upstream-row` บนหน้า `/telemetry` · การตรวจว่า `nginx_access.log` มี upstream 2 ที่อยู่ทำใน `hw/app/scripts/smoke.mjs` (ผ่าน · 82 บรรทัดตรง `log_format hw`)
- โหมด GPU ไม่อยู่ในรายงานนี้ (ดู `results/`)
