#!/usr/bin/env node
// Evidence step 7.4: one continuous video (<= 60 s) after the machine was destroyed:
// Vast.ai Billing (row of the instance with this tag) -> Instances (empty), UTC clock + nonce in the corner,
// e-mail / account balance / API keys blurred before anything is shown.
//   node dashboard/backcheck.js --state <vast storage state> --out vast_backcheck.webm [--nonce ...] [--tag ...]
"use strict";
const fs = require("fs");
const path = require("path");
const { chromium } = (() => { for (const m of ["playwright", "playwright-core", "@playwright/test"]) { try { return require(m); } catch (_) {} } throw new Error("playwright not found"); })();

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const STATE = arg("--state");
const OUT = arg("--out", "vast_backcheck.webm");
const NONCE = arg("--nonce", "qc99yzf6zhdq");
const TAG = arg("--tag", "hw-37a-qc99yz");
const BLUR_CSS = fs.readFileSync(path.join(__dirname, "blur.css"), "utf8");

async function prepare(page) {
  await page.addStyleTag({ content: BLUR_CSS + `
    [data-testid="credit-usage-section"]{filter:none !important;-webkit-filter:none !important} /* usage per instance, not the balance */
    #hw-corner{position:fixed;right:12px;bottom:12px;z-index:2147483647;background:#111;color:#fff;
      font:600 15px/1.35 monospace;padding:8px 12px;border-radius:6px;opacity:.92}` });
  await page.evaluate(({ nonce, tag }) => {
    const mail = /[\w.+-]+@[\w-]+\.[\w.]+/;
    const key = /\b[0-9a-f]{32,}\b/i;
    const bal = /(balance|credit|คงเหลือ)/i;
    for (const el of document.querySelectorAll("body *")) {
      const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(" ");
      if (mail.test(own) || key.test(own)) el.classList.add("hw-blur");
      if (bal.test(own) && own.length < 60) { el.classList.add("hw-blur"); if (el.nextElementSibling && el.nextElementSibling.textContent.length < 40) el.nextElementSibling.classList.add("hw-blur"); }
    }
    let c = document.getElementById("hw-corner");
    if (!c) { c = document.createElement("div"); c.id = "hw-corner"; document.body.appendChild(c); }
    const tick = () => { c.textContent = `UTC ${new Date().toISOString().replace("T", " ").slice(0, 19)} · nonce ${nonce} · ${tag}`; };
    tick(); setInterval(tick, 500);
  }, { nonce: NONCE, tag: TAG });
}

(async () => {
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
  const dir = path.join(path.dirname(OUT), ".bc-video");
  const ctx = await browser.newContext({ storageState: STATE, viewport: { width: 1280, height: 720 },
    recordVideo: { dir, size: { width: 1280, height: 720 } } });
  const page = await ctx.newPage();
  await page.addInitScript(() => { document.documentElement.style.visibility = "hidden"; });
  await page.goto("https://cloud.vast.ai/billing/", { waitUntil: "domcontentloaded" });
  await page.getByText(/Invoices|Charges/).first().waitFor({ timeout: 30000 }).catch(() => {});
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(2000);
  await prepare(page);
  await page.evaluate(() => { document.documentElement.style.visibility = "visible"; });
  const row = page.getByText(/hw-37a-qc99yz|67244243/).first();
  await row.scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(12000);
  await page.evaluate(() => { document.documentElement.style.visibility = "hidden"; });
  await page.goto("https://cloud.vast.ai/instances/", { waitUntil: "domcontentloaded" });
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(3000);
  await prepare(page);
  await page.evaluate(() => { document.documentElement.style.visibility = "visible"; });
  await page.waitForTimeout(10000);
  const v = page.video();
  await ctx.close();
  fs.renameSync(await v.path(), OUT);
  await browser.close();
  console.log("video ->", OUT);
})().catch((e) => { console.error(e); process.exit(1); });
