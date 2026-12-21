# Test Plan · SiteGate (ข้อ 7 · แทร็ก A)

อ้างอิง: `hw/docs/REQUIREMENTS.md` · `hw/docs/TEST-DATA.md` · `problems/07_sitegate.md` หัวข้อ 9

## 1. ขอบเขต

- **ทดสอบ:** เว็บโหมดจำลอง (`AI_MODE=mock`) ทั้งหมดผ่านเบราว์เซอร์ด้วย Playwright · API ทดสอบ `/api/test/*` ใช้เตรียมสถานะเท่านั้น
- **ไม่ทดสอบในแผนนี้:** คุณภาพโมเดลและความจุบน GPU (วัดในระยะ M และ C ด้วยสคริปต์ ดู `results/`)
- **สภาพแวดล้อม:** `cd hw/app && cp .env.example .env && docker compose up -d --build` · Chromium · `baseURL=http://127.0.0.1:3430`
- **ก่อนทุก Test Case:** `POST /api/test/reset` (header `X-Test-Key: hw-test-key`) · ทุก Test Case เตรียมข้อมูลของตัวเองหลัง reset ไม่พึ่งผลของข้ออื่น · หยุด/เปิด Dispatcher ด้วย `POST /api/test/dispatcher` body `{"paused": true|false}`
- **หลักฐาน:** ทุก Test Case อัด GIF ไว้ที่ `hw/evidence/gif/TC-*.gif`

## 2. Test Case

ภาพทดสอบสร้างด้วย `hw/test/fixtures/make_fixtures.mjs` ตามชื่อใน `TEST-DATA.md` · "ส่ง" = ล็อกอิน `staff1` แล้วเลือกไฟล์ใน `submit-files` กด `submit-send` · "สถานะ" = `data-status` ของ `result-row` ที่ `data-item` ตรงชื่อไฟล์ หลังรอสถานะสุดท้าย

### 2.1 Test Case ขั้นต่ำของโจทย์ (18 ข้อ)

| รหัส | ขั้นตอน | ผลที่คาดหวัง | อ้าง |
|---|---|---|---|
| TC-R1-1 | ส่ง `p5_nh0_nm0_nv0.jpg` | `OK` | BR-R1 |
| TC-R1-2 | ส่ง `p5_nh1_nm0_nv0.jpg` | `ALERT` | BR-R1 |
| TC-R1-3 | ส่ง `p5_nh2_nm0_nv0.jpg` | `ALERT` | BR-R1 |
| TC-R2-1 | ส่ง `p5_nh0_nm0_nv0_b.jpg` | `OK` | BR-R2 |
| TC-R2-2 | ส่ง `p5_nh0_nm1_nv0.jpg` | `WARN` | BR-R2 |
| TC-R2-3 | ส่ง `p5_nh0_nm2_nv0.jpg` | `ALERT` | BR-R2 |
| TC-R2-4 | ส่ง `p5_nh0_nm3_nv0.jpg` | `ALERT` | BR-R2 |
| TC-R3-1 | ส่ง `p4_nh0_nm0_nv1.jpg` | `WARN` | BR-R3 |
| TC-R3-2 | ส่ง `p4_nh0_nm0_nv2.jpg` | `WARN` | BR-R3 |
| TC-R3-3 | ส่ง `p4_nh0_nm0_nv3.jpg` | `ALERT` | BR-R3 |
| TC-R4-1 | ส่ง `p0_nh0_nm0_nv0.jpg` | `INVALID` | BR-R4 |
| TC-R4-2 | ส่ง `p1_nh0_nm0_nv0.jpg` | `OK` | BR-R4 |
| TC-R4-3 | ส่ง `p2_nh0_nm0_nv0.jpg` | `OK` | BR-R4 |
| TC-R4-4 | ส่ง `p15_nh0_nm0_nv0.jpg` | `OK` | BR-R4 |
| TC-R4-5 | ส่ง `p16_nh0_nm0_nv0.jpg` | `INVALID` | BR-R4 |
| TC-R4-6 | ส่ง `p17_nh0_nm0_nv0.jpg` | `INVALID` | BR-R4 |
| TC-PRI-1 | ส่ง `p16_nh1_nm0_nv0.jpg` | `INVALID` | BR-G7 |
| TC-MOCK-1 | ส่ง `gate.jpg` | `OK` | FR-15 |

### 2.2 กติกากลางและหน้าที่ของระบบ

| รหัส | ขั้นตอน | ผลที่คาดหวัง | อ้าง |
|---|---|---|---|
| TC-PRI-2 | ส่ง `p5_nh0_nm1_nv3.jpg` | `ALERT` | BR-G7 |
| TC-AUTH-1 | ล็อกอินครบ 4 บัญชีด้วย `Hw-test-pass` | เข้าได้ทุกบัญชี | FR-01 |
| TC-AUTH-2 | ล็อกอิน `staff1` รหัสผิด | เห็น `login-error` อยู่ที่ `/login` | FR-01 |
| TC-HEALTH-1 | `GET /api/health` | 200 `{"status":"ok"}` | FR-14 |
| TC-G1-1 | ส่งชุดปกติ 29 ภาพ | รับ 29 แถว | BR-G1 |
| TC-G1-2 | ส่งชุดปกติ 30 ภาพ | รับ 30 แถว ได้สถานะสุดท้ายครบใน 60 วินาที | BR-G1 · NFR-07 |
| TC-G1-3 | ส่งชุดปกติ 31 ภาพ | `submit-error` · ไม่มีแถวใหม่ | BR-G1 |
| TC-G1-4 | กดส่งโดยไม่เลือกไฟล์ | `submit-error` · ไม่มีแถวใหม่ | BR-G1 |
| TC-G2-1 | ส่งภาพ 5,242,879 ไบต์ | รับ | BR-G2 |
| TC-G2-2 | ส่งภาพ 5,242,880 ไบต์ | รับ | BR-G2 |
| TC-G2-3 | ส่งชุด 2 ภาพ ที่มีภาพ 5,242,881 ไบต์ 1 ภาพ | `submit-error` · ไม่มีแถวใหม่ทั้งชุด | BR-G2 |
| TC-G2-4 | ส่งชุดที่มีไฟล์ `.gif` 1 ไฟล์ | `submit-error` · ไม่มีแถวใหม่ทั้งชุด | BR-G2 |
| TC-G3-1 | ส่งชุดด่วน 4 ภาพ | รับ · `data-urgent="true"` | BR-G3 |
| TC-G3-2 | ส่งชุดด่วน 5 ภาพ | รับ · `data-urgent="true"` | BR-G3 |
| TC-G3-3 | ส่งชุดด่วน 6 ภาพ | `submit-error` · ไม่มีแถวใหม่ | BR-G3 |
| TC-G4-1 | หยุด Dispatcher → ส่งปกติ 10 → ด่วน 5 → ด่วน 5 → เปิด | เรียงแถวตาม `data-seq` แล้วไม่มีด่วนติดกันเกิน 4 ขณะยังมีปกติรอ · ด่วนทุกรายการมี `data-seq` น้อยกว่าปกติรายการที่ 3 | BR-G4 |
| TC-G5-1 | ส่ง `p2_nh0_nm0_nv0_fail2.jpg` | `OK` · `data-attempts="3"` | BR-G5 |
| TC-G5-2 | ส่งชุด `p2_nh0_nm0_nv0_poison.jpg` + `p2_nh0_nm0_nv0.jpg` | poison = `ERROR` `data-attempts="3"` · อีกภาพ `OK` | BR-G5 |
| TC-G6-1 | หยุด Dispatcher → ค้างปกติ 170 → ส่ง 29 | รับ (P + n = 199) | BR-G6 |
| TC-G6-2 | หยุด Dispatcher → ค้างปกติ 170 → ส่ง 30 | รับ (P + n = 200) | BR-G6 |
| TC-G6-3 | หยุด Dispatcher → ค้างปกติ 171 → ส่ง 30 | API ตอบ 429 · `Retry-After: 60` · `submit-error` | BR-G6 |
| TC-G6-4 | หยุด Dispatcher → ค้างปกติ 170 → ส่งปกติ 30 (P = 200) → ส่งชุดด่วน 1 ภาพ | รับ | BR-G6 |
| TC-G8-1 | `staff1` ส่ง `p5_nh1_nm0_nv0.jpg` (ALERT) → `reviewer1` แก้เป็น `OK` ด้วยเหตุผล `shadow ab` (9) | `override-error` · สถานะไม่เปลี่ยน | BR-G8 |
| TC-G8-2 | เตรียมเหมือน TC-G8-1 · แก้ด้วย `shadow abc` (10) | `data-status="OK"` · `data-original-status` เป็นค่าเดิม | BR-G8 |
| TC-G8-3 | เตรียมเหมือน TC-G8-1 · แก้ด้วย `shadow abcd` (11) | `data-status="OK"` · `data-original-status="ALERT"` | BR-G8 |
| TC-G8-4 | เตรียมเหมือน TC-G8-1 · แก้ด้วย `  shadow ab  ` (ช่องว่างหัวท้าย) | `override-error` · สถานะยังเป็น `ALERT` | BR-G8 |
| TC-G9-1 | U1 วันนี้: OK 9 + ALERT 1 | `data-ok-rate="90.0"` · `data-alert="none"` | BR-G9 · BR-G10 |
| TC-G9-2 | U1 วันนี้: OK 8 + ALERT 1 | `data-ok-rate="88.9"` · `data-alert="red"` | BR-G9 · BR-G10 |
| TC-G9-3 | U1 วันนี้: INVALID 2 อย่างเดียว | `data-ok-rate="NA"` · `data-n-invalid="2"` | BR-G9 |
| TC-G9-4 | ส่ง OK 8 + ALERT 1 แล้ว `reviewer1` แก้ ALERT เป็น OK | `data-ok-rate="100.0"` (ใช้สถานะหลังแก้) | BR-G9 · FR-09 |
| TC-G10-1 | U1 วันนี้: OK 62 + ALERT 7 (89.855) | `data-ok-rate="89.9"` · `data-alert="red"` | BR-G10 |
| TC-G10-2 | U1 วันนี้: OK 64 + ALERT 7 (90.141) | `data-ok-rate="90.1"` · `data-alert="none"` | BR-G10 |
| TC-G11-1 | ส่ง OK 9 + ALERT 1 แล้วดาวน์โหลด CSV | หัว `date,unit,total,ok,warn,alert,invalid,error,ok_rate` · ตัวเลขตรง `report-row` | BR-G11 |
| TC-G12-1 | `staff2` เปิด `/results` หลัง `staff1` ส่ง 1 ภาพ | ไม่เห็นแถว `data-unit="U1"` | BR-G12 |
| TC-G12-2 | `admin1` เปิด `/submit` และเรียก API ส่งงาน | ถูกพากลับ `/login` หรือ 403 | BR-G12 |
| TC-G12-3 | `staff1` เปิด `/telemetry` | ถูกพากลับ `/login` หรือ 403 | BR-G12 |
| TC-G12-4 | `staff1` ไม่เห็นปุ่ม `override-open` | ไม่มีปุ่ม | BR-G12 |
| TC-G12-5 | `admin1` เปิด `/results?override=<id>` ของรายการ ALERT | ถูกพากลับ `/login` หรือ 403 · ไม่มีกล่องแก้ผล | BR-G12 · BR-G8 |
| TC-G12-6 | `staff1` เปิด `/results?override=<id>` ตรง | ไม่มีกล่องแก้ผล · สถานะยังเป็น `ALERT` | BR-G12 · BR-G8 |
| TC-LB-1 | ส่งชุด 30 ภาพ | `/telemetry` มี `upstream-row` 2 แถว `data-count` > 0 ทั้งคู่ · `nginx_access.log` มี upstream 2 ที่อยู่ | FR-05 · FR-11 |
| TC-FO-1 | `docker compose stop mock-ai-1` → รอ 10 วินาที → ส่ง 20 ภาพ | ทั้ง 20 ไม่เป็น `ERROR` | NFR-05 |
| TC-STAMP-1 | เปิดทุกหน้า | `build-stamp` แสดงป้ายเครื่อง · `mock` · commit · เวลา UTC | FR-12 |
| TC-RES-1 | ส่ง 30 ภาพ 11 ชุด (330 แถว) | `/results` แสดง 330 แถวในหน้าเดียว ใหม่อยู่บน | FR-08 |

รวม **61 Test Case** (เพิ่ม TC-G10-1 · TC-G10-2 · TC-G12-5 · TC-G12-6 หลังการตรวจไขว้ ดู `PLAN-REVIEW.md`)

## 3. Traceability (FR · BR → Test Case)

| Requirement | Test Case |
|---|---|
| FR-01 | TC-AUTH-1 · TC-AUTH-2 |
| FR-02 · FR-03 | TC-G1-1…4 · TC-G2-1…4 · TC-G3-1…3 · TC-G6-3 |
| FR-04 | TC-G1-1 · TC-G1-2 |
| FR-05 | TC-LB-1 · TC-G4-1 |
| FR-06 | TC-R1-1 … TC-R4-6 · TC-PRI-1 · TC-PRI-2 |
| FR-07 | TC-G5-1 · TC-G5-2 |
| FR-08 | TC-RES-1 · TC-G12-1 |
| FR-09 | TC-G8-1…4 · TC-G9-4 · TC-G12-5 · TC-G12-6 |
| FR-10 | TC-G9-1…4 · TC-G11-1 |
| FR-11 | TC-LB-1 · TC-G12-3 |
| FR-12 | TC-STAMP-1 |
| FR-13 | ใช้ในทุก TC (reset) · TC-G4-1 · TC-G6-1…4 (dispatcher) |
| FR-14 | TC-HEALTH-1 |
| FR-15 | TC-MOCK-1 · TC-G5-1 · TC-G5-2 |
| FR-16 | วัดในระยะ C (`results/quality/` · `results/serving/`) |
| FR-17 | `test/BUG-HUNT.md` (รันทั้งชุดกับ `BUG_MODE=1`) |
| BR-G1 | TC-G1-1…4 |
| BR-G2 | TC-G2-1…4 |
| BR-G3 | TC-G3-1…3 |
| BR-G4 | TC-G4-1 |
| BR-G5 | TC-G5-1 · TC-G5-2 |
| BR-G6 | TC-G6-1…4 |
| BR-G7 | TC-PRI-1 · TC-PRI-2 |
| BR-G8 | TC-G8-1…4 · TC-G12-5 · TC-G12-6 |
| BR-G9 | TC-G9-1…4 |
| BR-G10 | TC-G10-1 (89.9) · TC-G9-1 (90.0) · TC-G10-2 (90.1) · TC-G9-2 |
| BR-G11 | TC-G11-1 |
| BR-G12 | TC-G12-1…6 · TC-AUTH-1 |
| BR-R1 | TC-R1-1…3 |
| BR-R2 | TC-R2-1…4 |
| BR-R3 | TC-R3-1…3 |
| BR-R4 | TC-R4-1…6 |

## 4. Exit Criteria

1. Test Case ที่ผ่าน ≥ **95%** (อย่างน้อย 58 จาก 61) ในรอบเดียวที่ `BUG_MODE=0` ไม่ retry
2. Test Case ขั้นต่ำของโจทย์ 18 ข้อ (หัวข้อ 2.1) ผ่าน **100%**
3. ไม่มีข้อที่ไม่ผ่านและจัดเป็น "เว็บผิด" ที่เกี่ยวกับ R1–R4 หรือ G1–G8 (**0 ข้อ**)
4. ทุก Test Case มี GIF ที่เปิดได้ **100%**

ส่งมอบได้เมื่อผ่านทั้ง 4 ข้อ
