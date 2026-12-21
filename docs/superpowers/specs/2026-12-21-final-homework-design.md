# Final Homework (CWN week 5) – short design

Date: 2026-12-21 · Exam ID 37 · Approved in chat by the student on 2026-12-21.

## Intent

Submit both assigned problems of the Teaching CWN final homework as late as little as possible:

- Track A: problem 7 SiteGate (YOLO11s fine-tune) → repo `cwn-id37-track-a`
- Track B: problem 2 VoiceOfCustomer (Qwen3-4B-Instruct-2507 + QLoRA) → repo `cwn-id37-track-b`

Source of truth: `D:\Teaching_CWN2026\05_Final_Homework\README.md`, `problems/07_sitegate.md`, `problems/02_voice_of_customer.md`, `t0_kit/`.

## Constraints

- Official deadline 2026-12-20 18:00 has passed. Late penalty 10 points per 24 h; not accepted after 2026-12-23 18:00. Target: both submitted before 2026-12-22 18:00.
- No new software installed on the Windows machine. Use git + github.com web UI instead of `gh`; ffmpeg runs on the rented Vast.ai machine or inside a Docker container.
- One continuous GPU rental per problem, `train` phase ≤ 60 min, recorder.py running before training.
- Codex accounts are unusable; the cross-vendor review step (D3) uses the yolo accounts.
- No keys, tokens, `.env` or Playwright storage state in any branch.

## Approaches considered

1. **Track A first, then track B (chosen).** Track A reuses the instructor's SiteFleet example (`example/A_sitefleet`, same YOLO11s stack) and the week 3 SiteSafe Inspect code (same PPE domain); GPU cost is about half. Finishing one complete problem early protects half the grade.
2. Both tracks in parallel. Faster in theory, but doubles the context to manage and risks two half-finished submissions.
3. Local-only parts of both first, GPU parts last. Secures ~60 non-GPU points per problem quickly, but leaves both GPU runs to the last day with no slack for a failed rental.

Fallback from approach 3 is kept: if time runs short on a problem, its non-GPU phases (A, B, D, V, E3) ship first.

## Order of work per problem

1. Phase A docs (user stories, requirements, design, test data, secret bugs) and phase B plan (10–14 blocks, DAG, Gantt).
2. Web app in mock mode (Next.js + PostgreSQL outbox/dispatcher + local NGINX + mock-ai containers) on port 3430; rehearse train/eval/loadgen scripts locally on a small sample.
3. One GPU rental: phases M (train, eval) and C (serve, quality, load c1/c2/c3, failover); timelapse and GPU GIFs; teardown.
4. Phase D (charters, ≥30 test cases, cross review, Playwright with GIFs, bug hunt) and phase E (cost, delivery report).
5. Tag `hw-final`, Release with weights via the web UI, submit the Google Form.

## Left to the builder

Exact block breakdown, library choices inside the reference stacks, and NGINX/micro-batch tuning values, within the limits the homework README fixes.
