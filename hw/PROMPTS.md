# PROMPTS · SiteGate (ข้อ 7 · แทร็ก A)

พรอมต์ที่ใช้จริงในแต่ละขั้น เรียงตามเวลา · คำตอบของ AI ของแต่ละขั้นอยู่ใน `hw/results/answers/`

## ระยะ A (2026-12-21 · Claude Code · Opus 5.5 · session หลัก)

### A1–A4

```text
อ่าน README การบ้าน (05_Final_Homework/README.md) หัวข้อ งานที่ต้องทำ · กติกากลาง · ข้อกำหนดของเว็บเพื่อการตรวจ
· รูปแบบล็อก NGINX · schema ของ predictions.jsonl และไฟล์โจทย์ problems/07_sitegate.md ทั้งไฟล์
ใช้ตัวอย่าง example/A_sitefleet/docs เป็นรูปแบบเอกสาร แล้วเขียนเอกสารระยะ A ของ SiteGate ลง hw/docs/:
- USER-STORIES.md: ≥ 15 เรื่อง · Must/Should/Could · อ้างคำพูดจากบทสัมภาษณ์หัวข้อ 1.1 · ผู้ใช้เป็น 1 ใน 3 บทบาท
- REQUIREMENTS.md: FR · BR G1–G12 + R1–R4 พร้อมค่าขอบ 3 จุดตรงโจทย์ · NFR ≥ 6 ที่มี SLO p95 500 ms, error < 1%,
  f1_no_hardhat ≥ 0.800 และ +0.050 · ตาราง User Story → Requirement ครบทุก Must
- DESIGN.md: Mermaid 4 ภาพ (Architecture · ER · Sequence · State) · API contract Dispatcher ↔ NGINX ·
  วิธีทำ G3 G4 G5 G6 · ข้อกำหนดของเว็บเพื่อการตรวจครบ 5 ส่วน
- TEST-DATA.md: ข้อมูลของค่าขอบทุกจุดของ R1–R4 และกติกากลาง
- BUGS-SECRET.md: BUG_MODE=1 ผิด 3 กติกาจาก R1–R4 / G3–G6 ที่ค่าขอบ
ป้ายเครื่องเขียนเป็น hw-37a-<nonce6> จนกว่าจะได้ nonce
```

หมายเหตุ: หลังได้ nonce (2026-12-21) แทน `hw-37a-<nonce6>` ในเอกสารเป็น `hw-37a-qc99yz` ด้วย sed (ไม่ได้แก้เนื้อหาอื่น)
