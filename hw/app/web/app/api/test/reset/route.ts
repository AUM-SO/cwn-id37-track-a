import { rm } from 'node:fs/promises';
import path from 'node:path';
import { tx } from '@/lib/db';
import { resetDispatcherState, setPaused } from '@/dispatcher';
import { testApiAllowed } from '@/lib/testApi';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: Request) {
  const deny = testApiAllowed(req);
  if (deny) return deny;
  await tx(async (c) => {
    await c.query('TRUNCATE overrides, attempts, items, batches RESTART IDENTITY CASCADE');
    await c.query('UPDATE dispatcher_state SET paused = FALSE, urgent_streak = 0, seq_counter = 0 WHERE id = 1');
  });
  await resetDispatcherState();
  await setPaused(false);
  await rm(process.env.UPLOAD_DIR || path.join(process.cwd(), 'data', 'uploads'), { recursive: true, force: true }).catch(() => {});
  return Response.json({ ok: true });
}
