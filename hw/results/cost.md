# ค่าเช่า GPU · SiteGate (แทร็ก A)

ที่มา: [`vast_billing.csv`](https://github.com/AUM-SO/cwn-id37-track-a/blob/evidence-live/evidence/live/vast_billing.csv) ใน branch `evidence-live` (export จากหน้า Billing ของ Vast.ai วันที่ 2026-12-22 หลังลบเครื่อง)

| instance id | ป้ายเครื่อง | GPU | ราคาต่อชั่วโมง | เริ่ม (UTC) | จบ (UTC) | ค่า GPU | ค่า disk | รับส่งข้อมูล | **รวม (USD)** |
|---|---|---|---:|---|---|---:|---:|---:|---:|
| 67244243 | `hw-37a-qc99yz` | 2× RTX 3090 | 0.3802 (GPU 0.3200 + disk 0.0602) | 2026-12-22 02:44:56 | 2026-12-22 04:30 | 0.561 | 0.106 | 0.004 | **0.671** |

- เวลาที่คิดเงิน: GPU 1.752 ชั่วโมง · disk 1.758 ชั่วโมง
- รับส่งข้อมูล = อัปโหลด 0.001 + ดาวน์โหลด 0.003
- เช่า 1 เครื่อง 1 ครั้ง ไม่มีเครื่องที่เปิดไม่ขึ้นหรือลบทิ้งระหว่างทาง
- หลังลบเครื่อง `vastai show instances` ว่าง (`instances_empty.txt` เวลา 04:30:05 UTC)
