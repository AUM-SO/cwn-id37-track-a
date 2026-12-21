# แผนงานแทร็ก A · ข้อ 7 SiteGate

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (inline, ตามที่ผู้ใช้ตั้งไว้ใน CLAUDE.md) ทำทีละ Task · ขั้นใช้ checkbox (`- [ ]`)

**Goal:** ส่ง repository `cwn-id37-track-a` ที่ได้คะแนนตามเกณฑ์ 100 คะแนนของ README การบ้านให้มากที่สุด ภายใน 22 ธ.ค. 2569 18:00 น.

**Architecture:** เว็บ Next.js + PostgreSQL (Outbox + Dispatcher) + NGINX + mock-ai 2 ตัว รันด้วย `docker compose` บนเครื่องเรา (พอร์ต 3430) · บนเครื่องที่เช่า 2 GPU: YOLO11s fine-tune แล้วเปิด FastAPI micro-batching พอร์ต 8101–8104 / 8201–8204 หลัง NGINX `least_conn` พอร์ต 8080 · โค้ดทั้งหมดให้ทีม AI (`agent-team` ใน container `multi-account`) เขียนตาม `blocks.json` ตามที่การบ้านบังคับ

**Tech Stack:** Next.js 15 · PostgreSQL 16 · NGINX ≥1.18 · Ultralytics YOLO11s · FastAPI · Playwright · Vast.ai (สกิล `vastai`) · `recorder.py` 1.0-rc1

**Spec:** `docs/superpowers/specs/2026-12-21-final-homework-design.md` · ข้อกำหนดจริง: `D:\Teaching_CWN2026\05_Final_Homework\README.md` และ `problems\07_sitegate.md` (อ่านคู่กันทุก Task)

**ตัวอย่างอ้างอิง:** `D:\Teaching_CWN2026\05_Final_Homework\example\A_sitefleet\` (โครงไฟล์ · `plan/blocks.json` 12 บล็อก · เอกสารระยะ A) และ `D:\Teaching_CWN2026\03_week03\03_Agent_Team_End_to_End\01_sitesafe_inspect\code_reference\` (โค้ดเว็บ + `lb/` ของโดเมนเดียวกัน)

## Global Constraints

- เลขผู้สอบ `37` · ป้ายเครื่อง `hw-37a-<6 ตัวแรกของ nonce A>` · `STUDENT_TAG` เท่ากับป้ายเครื่อง
- `SEED = int(sha256(NONCE).hexdigest()[:8], 16)` · `ORDER` เรียงตาม `sha256(f"{NONCE}:{id}")` (สูตรใน README หัวข้อ "ค่าที่ได้จาก nonce")
- Dataset `construction-site-safety` รุ่น 28: train 2,605 · val 114 · **ห้ามใช้ Test Set 82 ภาพ**
- Baseline = checkpoint จบ epoch 3 (`baseline.pt`) · เทรน ≥ 10 epoch · ช่วง `train` ≤ 60 นาที
- เป้า: `f1_no_hardhat` ≥ 0.800 และดีกว่า Baseline ≥ 0.050 · SLO p95 `latency_ms` ≤ 500 ms · error < 1%
- R1 NH≥1 → ALERT · R2 NM=1 → WARN, NM≥2 → ALERT · R3 NV≥1 และ NV×100 ≤ 50×P → WARN, > → ALERT · R4 P=0 หรือ P≥16 → INVALID · G10 แดงเมื่ออัตราปกติ < 90.0
- mock: ชื่อไฟล์ `p<P>_nh<NH>_nm<NM>_nv<NV>` · แบบอื่น = `p3_nh0_nm0_nv0`
- ห้ามมี key · token · `.env` · storage state ใน repo ทุก branch · ห้ามติดตั้งโปรแกรมบนเครื่อง Windows (ใช้ git + หน้าเว็บ GitHub แทน `gh` · ffmpeg บนเครื่องที่เช่าหรือใน Docker)
- บัญชี AI: Claude `yolo1`–`yolo5` · บัญชี `cyolo` ใช้ไม่ได้ (ดู memory `no-codex-use-yolo`)

## Review Focus

1. **ค่าขอบ G6 (429):** P+n = 200 รับ · 201 ได้ 429 และ `Retry-After: 60` · ชุดด่วนไม่ถูกนับ → อยู่ใน unit test ของ Task 4 (บล็อกกติกา)
2. **G4 ด่วน 4 : 1 ด้วย `data-seq`:** ด่วนติดกัน 4 แล้วต้องเป็นปกติ เมื่อมีปกติรอ → test ใน Task 4
3. **K7 1 : 1 ระหว่าง `request_id` กับ `nginx_access.log`:** ทุกสคริปต์ eval/loadgen ต้องส่ง `X-Request-Id` เอง → ตรวจในการซ้อม Task 5
4. **ฉีด CSS เบลออีเมล ยอดเงิน API key ก่อนจับภาพ Vast.ai ทุกภาพ:** ไม่เบลอหัก 2 คะแนน → ตรวจภาพแรกด้วยตาใน Task 6
5. **K3 push ห่างไม่เกิน 15 นาที:** recorder ต้องเปิดก่อนเทรนและ token push ได้ → ตรวจ commit แรกบน `evidence-live` ใน Task 6 ก่อนเริ่ม `train`

---

### Task 0: ข้อมูลที่ต้องได้จากผู้ใช้ (บล็อกงาน GPU และการ push)

- [ ] nonce แทร็ก A (copy จาก Sheet) → คำนวณ `SEED` · ป้ายเครื่อง แล้วจดใน `hw/results/train/train-config.json` ภายหลัง
- [ ] ชื่อบัญชี GitHub · repo `cwn-id37-track-a` แบบ Public ที่ผู้ใช้สร้างเอง → `git remote add origin` แล้ว push `main`
- [ ] เครดิต Vast.ai ≥ $5
- [ ] ชื่อจริง-นามสกุล (อภิรักษ์ พุฒเนียม) และ **รหัสพนักงาน** สำหรับ `README.md` / `submission.json`

### Task 1: เตรียม container `multi-account` ให้ใช้สกิลของการบ้านได้

**Files:** ไม่มีใน repo · แก้ใน volume `ai-accounts` ของ container

- [ ] คัดลอก `00_resource/skills/{agent-team,dag-planner}` เข้า `/root/ai-accounts/.Claude/shared/skills/` (และ `.Codex/shared/skills/`) ด้วย `docker cp`
- [ ] สร้าง `/workspace/id37a/` ใน container แล้ว `docker cp` repo นี้เข้าไป (container ไม่ได้ mount โฟลเดอร์ของ Windows)
- [ ] รัน `team.py check` · ผลที่ต้องเห็น: `yolo1` และ `yolo2` พร้อมอย่างน้อย 2 บัญชี
- [ ] ถ้าน้อยกว่า 2 บัญชี: หยุดแล้วแจ้งผู้ใช้ (งาน B3 และ D3 ต้องใช้หลายบัญชี)

### Task 2: ระยะ A · เอกสาร Requirement และ Design (10 คะแนน)

**Files:** สร้าง `hw/docs/USER-STORIES.md` · `REQUIREMENTS.md` · `DESIGN.md` · `TEST-DATA.md` · `BUGS-SECRET.md` · `hw/PROMPTS.md` · `hw/results/answers/A*.md`

- [ ] A1: User Story ≥ 15 เรื่อง จากบทสัมภาษณ์หัวข้อ 1.1 ของ `07_sitegate.md` · ทุกเรื่องมี Must/Should/Could · อ้างบทพูด · ผู้ใช้เป็น 1 ใน 3 บทบาท
- [ ] A2: BR ครบ G1–G12 + R1–R4 (16 ข้อ) ค่าขอบ 3 จุดตรงโจทย์ · NFR ≥ 6 (มี p95 500 ms · error < 1% · f1 ≥ 0.800) · ตาราง Story → Requirement ครบทุก Must
- [ ] A3: Mermaid 4 ภาพ (Architecture · ER · Sequence · State) · API contract Dispatcher ↔ NGINX · วิธีทำ G3 G4 G5 G6 · ข้อกำหนดเว็บเพื่อการตรวจ 5 ส่วน (README หัวข้อ "ข้อกำหนดของเว็บเพื่อการตรวจ")
- [ ] A4: ข้อมูลทดสอบค่าขอบ R1–R4 ทุกจุด · `BUG_MODE=1` ผิด 3 กติกาที่ค่าขอบ
- [ ] ตรวจ: Mermaid render ได้ (วางใน GitHub preview หลัง push) · นับ story ≥ 15 · ตรวจ BR 16 ข้อเทียบตาราง R1–R4 ของโจทย์ทีละค่า
- [ ] commit `docs(A): requirement and design for SiteGate`

### Task 3: ระยะ B · แผนบล็อกและ DAG (5 คะแนนจาก B1–B2)

**Files:** สร้าง `hw/plan/blocks.json` · `PLAN.md` · `dag.png` · `gantt-plan.png`

- [ ] B1: 12 บล็อก ตามโครงตัวอย่าง SiteFleet (`B01` scaffold … `B12` รวมระบบ) ปรับเป็น SiteGate · ≥ 4 สกิล · บล็อก `review` ≥ 1 · `depends_on` ไม่วน · บัญชีเป็น `yolo*` เท่านั้น
- [ ] B2: ใช้สกิล `dag-planner` วาด `dag.png` และ `gantt-plan.png` · ระบุบล็อกเสี่ยงที่สุดพร้อมเหตุผล · What-if 1 กรณี (บัญชีหนึ่งโควตาหมด)
- [ ] ตรวจ: สคริปต์ของ `dag-planner` ตรวจวงจรผ่าน · จำนวนบล็อก 10–14
- [ ] commit `plan(B): blocks, DAG and Gantt`

### Task 4: ระยะ B3 · ให้ทีม AI สร้างระบบ (3 คะแนน + เป็นฐานของหมวด V 22 คะแนน)

**Files:** สร้าง `hw/app/` ทั้งหมด (`docker-compose.yml` · `.env.example` · `web/` · `nginx/` · `mock-ai/` · `dashboard/` · `ai/{train,serve,eval,loadgen}/`) · `hw/agent-team/{board.md,state.json,ledger.jsonl}` · `hw/plan/REPORT.md` · `gantt-actual.png`

- [ ] รัน `blocks.json` ด้วย `agent-team` ใน `/workspace/id37a/` แล้ว `docker cp` ผลกลับ
- [ ] บล็อกกติกาต้องมี unit test ของ Review Focus 1–2 และค่าขอบ R1–R4 ทั้งหมด (`TC-R1-1` … `TC-MOCK-1`)
- [ ] ตรวจบนเครื่องเรา: `cp .env.example .env` · `docker compose up -d --build` · `curl http://127.0.0.1:3430/api/health` ได้ 200 ภายใน 600 วินาที
- [ ] ตรวจ: ส่ง `p5_nh0_nm1_nv0.jpg` → `WARN` · `p16_nh1_nm0_nv0.jpg` → `INVALID` · `gate.jpg` → `OK`
- [ ] คัดลอก run folder ของ agent-team · เขียน `REPORT.md` (เวลาแผน/จริง · รอบ · token ทุกบล็อก) + `gantt-actual.png`
- [ ] commit `feat(B3): SiteGate system built by agent team` แล้ว push `main`

### Task 5: ซ้อมสคริปต์ GPU บนเครื่องเรา (ไม่เสียเงิน)

**Files:** `hw/app/ai/train/` · `serve/` · `eval/` · `loadgen/` · `hw/app/dashboard/`

- [ ] เทรน 1 epoch บนภาพ ~20 ภาพใน container Python (CPU) ให้สคริปต์เขียน `train-log.csv` · `val-log.csv` มีช่อง `ts_utc` และ `tag`
- [ ] รัน eval ผ่าน NGINX โหมดจำลอง กับภาพปลอม 10 ภาพ → `predictions.jsonl` ตรง schema · ทุก `request_id` อยู่ใน `nginx_access.log` (Review Focus 3)
- [ ] รัน loadgen แบบสั้นกับโหมดจำลอง → `summary.json` คำนวณซ้ำจาก `loadgen_raw.jsonl` ได้ตรง
- [ ] เปิด dashboard 1280×720 4 ช่อง และสคริปต์ Playwright จับภาพทุก 20 วินาที + CSS เบลอ ได้ภาพจริง 2 ภาพ
- [ ] commit `chore: rehearse GPU scripts in mock mode`

### Task 6: เช่า GPU ครั้งเดียว · ระยะ M และ C (36 คะแนน)

**Files:** `hw/results/train/*` · `hw/results/quality/*` · `hw/results/serving/*` · `hw/results/deploy/E2E.md` · `hw/evidence/gif/gpu-*.gif` · branch `evidence-live`

- [ ] **ถามผู้ใช้ก่อนเช่า** (เสียเงินจริง): ราคา/ชั่วโมง · รุ่น GPU 2 ใบ VRAM ≥ 24 GB · ป้าย `hw-37a-<nonce6>`
- [ ] เปิด `recorder.py` ตาม README ขั้นที่ 2 → ตรวจว่ามี commit แรกบน `evidence-live` ก่อนเริ่ม `train` (Review Focus 5)
- [ ] M1 `setup` → M2 `train` ≤ 60 นาที + timelapse → M3 `eval` val → C2 `eval` ชุดลับ 82 ภาพ ทั้ง baseline และ trained → C1 `serve` 10 รายการแรกของ `ORDER` ผ่านเว็บ → C3 `load` c1 c2 c3 → C4 `failover`
- [ ] รวม `train.mp4` / `eval.mp4` ด้วย ffmpeg บนเครื่องที่เช่า
- [ ] E1 `teardown`: เก็บ `vast_instance_end.json` · คัดลอก `results/` กลับ (ห้ามแก้) · `kill` recorder · ลบเครื่อง · `instances_empty.txt` · อัด `vast_backcheck.mp4` ภายใน 60 นาที
- [ ] ตรวจ: หน้า Instances ว่าง · K7 1 : 1 ด้วยสคริปต์นับ · แต่ละกลุ่ม GPU ≥ 20% ของคำขอ
- [ ] commit ผลขึ้น `main`

### Task 7: ระยะ M4 · C5 · เอกสารวิเคราะห์

**Files:** `hw/results/train/COMPARE.md` · `DATA-CARD.md` · `hw/results/serving/SERVING.md`

- [ ] `COMPARE.md`: ตัวเลข val ตรงกับคำนวณซ้ำจาก `val_predictions.jsonl` · ระบุ 3–10 `id` ของชุดลับที่ตอบผิดพร้อมสาเหตุ · Overfitting อ้าง `train_loss` / `val_loss` ≥ 2 epoch · จำนวนภาพบวกจริงใน val และความน่าเชื่อถือ
- [ ] `SERVING.md`: ความจุ 3 แบบ · c2÷c1 · c3÷c2 · ค่าที่ตั้งจริง · คอขวดอ้างตัวเลข ≥ 2 ค่า
- [ ] commit

### Task 8: ระยะ D · Verification (14 คะแนน)

**Files:** `hw/test/{CHARTERS,EXPLORATION,TEST-PLAN,PLAN-REVIEW,TEST-REPORT,BUG-HUNT}.md` · `hw/test/e2e/` · `hw/evidence/gif/TC-*.gif` · `hw/test/evidence/bughunt/`

- [ ] D1 Charter ≥ 4 + สำรวจด้วย `playwright-cli` (ผลที่คาดก่อนผลที่พบ)
- [ ] D2 Test Plan ≥ 30 TC · ครบ 18 TC ขั้นต่ำของโจทย์ · Traceability ทุก FR/BR · Exit Criteria ตัวเลข ≥ 2 ข้อ
- [ ] D3 ตรวจไขว้: ใช้บัญชีอื่นที่ไม่ใช่ผู้เขียน · บันทึกใน `PLAN-REVIEW.md` และ `ledger.jsonl` (ความเสี่ยง: ไม่มี Codex ทำให้ "ต่างค่าย" ไม่ผ่าน อาจเสีย 2 คะแนน)
- [ ] D4 Playwright ทุก TC พร้อม GIF (แปลง webm → gif ด้วย ffmpeg ใน Docker) · จัดสาเหตุข้อที่ไม่ผ่าน
- [ ] D5 รันกับ `BUG_MODE=1` โดยไม่เปิด `BUGS-SECRET.md` · สรุปจับได้กี่ข้อจาก 3
- [ ] commit

### Task 9: ระยะ E · ปิดงานและส่ง

**Files:** `README.md` · `submission.json` · `hw/results/cost.md` · `hw/DELIVERY.md` · `evidence-live` (ไฟล์ปิดงาน)

- [ ] export `vast_billing.csv` หลังลบเครื่อง 1–24 ชม. · `cost.md` ต่างไม่เกิน 1% · push ขึ้น `evidence-live` · ลบ fine-grained token
- [ ] `DELIVERY.md`: Story → Requirement → TC → ผล ครบทุก Must · ข้อสรุปตรง Exit Criteria
- [ ] ตรวจตามรายการ "ตรวจตัวเองก่อนส่ง" ของ README ทุกข้อ รวม `git log --all -p | grep` หา key/token
- [ ] `git tag hw-final && git push origin main hw-final` · ผู้ใช้สร้าง Release `hw-final` บนหน้าเว็บ แนบ `best.pt` และ `baseline.pt` · ผู้ใช้ส่ง Google Form
