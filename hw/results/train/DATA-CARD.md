<!-- tag: hw-37a-qc99yz · ts_utc: 2026-12-22T02:53:23.238Z -->
# DATA-CARD · SiteGate (ข้อ 7 · แทร็ก A)

| เรื่อง | ค่า |
|---|---|
| tag | `hw-37a-qc99yz` |
| Dataset | [`construction-site-safety`](https://universe.roboflow.com/roboflow-universe-projects/construction-site-safety) รุ่น 28 · Roboflow Universe |
| สัญญาอนุญาต | CC BY 4.0 |
| รูปแบบที่ดาวน์โหลด | `yolov8` (YOLO txt: `cls cx cy w h` normalized) · ใช้ `ROBOFLOW_API_KEY` |
| ชุดเทรน | **2,605 ภาพ** (Training Set ทั้งหมด · ภาพถูกตัดต่อแบบ Mosaic มาจาก Roboflow) |
| Validation | **114 ภาพ** (Validation Set ทั้งหมด · ภาพเดี่ยว) · ใช้เลือก checkpoint และ `conf_threshold` |
| Test Set (82 ภาพ) | **ไม่ใช้** · โฟลเดอร์ `test/` ถูกลบทันทีหลังดาวน์โหลดโดยไม่เปิดอ่าน · `data.yaml` ไม่มีคีย์ `test` |
| การแบ่งข้อมูล | ใช้ split ของ Dataset ตามโจทย์ ไม่สุ่มใหม่ |
| SEED | `3855649255` = int(sha256(NONCE)[:8], 16) · ใช้ในการเทรน (`train.py`) |
| sha256 ของ `data.yaml` ที่ใช้เทรน | `66198a15b9208208b551521568213dbecf2f992b0b0aff8cdd7159678082fc6c` |
| ภาพซ้ำกันระหว่าง train กับ val (sha256 ตรงกัน) | 0 |
| ภาพซ้ำกับชุดวัดผลลับ (manifest.csv) | ยังไม่ได้ตรวจ (ไม่มี manifest) |

## ขนาดภาพ

| split | ขนาด (จำนวนภาพ) |
|---|---|
| train | 640x640: 2605 |
| val | 640x640: 114 |

## การกระจายตามคลาส (10 คลาสตาม `data.yaml`)

| id | คลาส | ใช้ในโจทย์ | กรอบ train | ภาพ train | กรอบ val | ภาพ val |
|---|---|---|---:|---:|---:|---:|
| 0 | `Hardhat` | — | 3,145 | 1,314 | 79 | 42 |
| 1 | `Mask` | — | 1,651 | 1,096 | 21 | 19 |
| 2 | `NO-Hardhat` | NH | 2,317 | 1,380 | 69 | 37 |
| 3 | `NO-Mask` | NM | 3,097 | 1,531 | 74 | 44 |
| 4 | `NO-Safety Vest` | NV | 3,962 | 1,864 | 106 | 56 |
| 5 | `Person` | P | 9,532 | 2,526 | 166 | 84 |
| 6 | `Safety Cone` | — | 3,366 | 631 | 44 | 13 |
| 7 | `Safety Vest` | — | 3,033 | 1,319 | 41 | 28 |
| 8 | `machinery` | — | 5,247 | 2,101 | 55 | 26 |
| 9 | `vehicle` | — | 1,545 | 744 | 42 | 16 |
| | **รวม** | | **36,895** | | **697** | |

ภาพที่ไม่มีกรอบเลย: train 6 · val 10

## ระดับภาพตามตัวชี้วัดของโจทย์

| split | ภาพ | บวกจริง (NO-Hardhat ≥ 1) | OK | WARN | ALERT | INVALID |
|---|---:|---:|---:|---:|---:|---:|
| train | 2,605 | 1,380 | 240 | 425 | 1832 | 108 |
| val | 114 | 37 | 13 | 14 | 56 | 31 |

- validation มีภาพบวกจริงเพียง **37 ภาพ** จาก 114 · F1 บน validation จึงแกว่งได้มาก (ทายผิด 1 ภาพเปลี่ยนค่าได้หลายจุด) ใช้เลือก checkpoint/threshold ได้ แต่ต้องรายงานความไม่แน่นอนใน `COMPARE.md`
- สถานะคำนวณจากเฉลยด้วยกติกา R1–R4 + G7 (`P` = Person · `NH` = NO-Hardhat · `NM` = NO-Mask · `NV` = NO-Safety Vest)
- รายการภาพทั้งหมดพร้อม sha256 อยู่ใน `split.json`
