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

## ระยะ B (2026-12-21 · บัญชี yolo1 · yolo2)

- **B1–B2:** Claude Code session หลักเขียน `plan/blocks.json` จากเอกสารระยะ A แล้วสั่ง `dagplan.py dag sitegate` และ `dagplan.py plan sitegate --accounts yolo1:80,yolo2:80,cyolo1:80,cyolo2:80`
- **B3:** พรอมต์ของทั้ง 12 บล็อกสร้างจาก `title` · `detail` · `done` ใน `plan/blocks.json` ด้วย `dagplan.py export` · ข้อความเต็มของทุกบล็อกอยู่ในช่อง `prompt` ของ `agent-team/state.json`

## ระยะ D (2026-12-22)

- **D1 · D2 · D4 · D5:** Claude Code session หลัก ทำตามแผนใน `docs/superpowers/plans/2026-12-21-track-a-sitegate.md` Task 8
- **D3:** บัญชี yolo2 · พรอมต์เต็มอยู่ในช่อง `prompt` ของ `agent-team/state-d3-review.json`

## ระยะ M · C · E (2026-12-22)

Claude Code session หลักสั่งงานบนเครื่องที่เช่าผ่าน SSH ตามแผนเดียวกัน Task 6–9 · ข้อความของผู้ใช้ที่อนุมัติแต่ละขั้น:

```text
อนุมัติ เช่าเลย
เก็บหลักฐานที่พิสูจน์ว่าทำจริง
```

ลำดับคำสั่งของช่วง `load` และ `failover` อยู่ใน `app/ai/run_load_failover.sh`
