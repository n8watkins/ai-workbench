// Draws every event cover as a 1080 x 1080 PNG, plus sheet.png for the README.
// Run it from this folder: npm install && npx playwright install chromium && npm run draw
// Somewhere else? Add place: 'Your city' to an event below to replace Los Angeles.
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { cover } from './scene.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));

const events = [
  { file: 'your-first-ai-helper', title: ['Your First', 'AI Helper'], sub: 'Set it up and finish one real task', palette: 'cyan', object: 'laptop' },
  { file: 'answer-every-customer', title: ['Answer Every', 'Customer Today'], sub: 'Hands-on AI for small business', palette: 'blue', object: 'customer' },
  { file: 'voice-note-to-estimate', title: ['Voice Note', 'to Estimate'], sub: 'Hands-on AI for contractors', palette: 'sand', object: 'voice' },
  { file: 'finish-one-grant-answer', title: ['Finish One', 'Grant Answer'], sub: 'Hands-on AI for small nonprofits', palette: 'violet', object: 'grant' },
  { file: 'one-notice-a-week-of-posts', title: ['One Notice, a', 'Week of Posts'], sub: 'Hands-on AI for churches and clubs', palette: 'glass', object: 'megaphone' },
  { file: 'fill-your-empty-slots', title: ['Fill Your', 'Empty Slots'], sub: 'Hands-on AI for salon and wellness pros', palette: 'coral', object: 'slots' },
  { file: 'resume-for-one-real-job', title: ['Your Resume for', 'One Real Job'], sub: 'Hands-on AI for job seekers', palette: 'ice', object: 'resume' },
  { file: 'build-night', title: ['Build Night'], sub: 'Bring a laptop, finish something small', palette: 'midnight', object: 'build' },
];

const browser = await chromium.launch();
const tmp = mkdtempSync(path.join(here, '.draw-'));
try {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 1 });
  const show = async (name, html) => {
    const file = path.join(tmp, `${name}.html`);
    writeFileSync(file, html);
    await page.goto(`file://${file}`);
    await page.evaluate(() => document.fonts.ready);
  };
  for (const event of events) {
    await show(event.file, cover({ ...event, base: '../' }));
    const right = await page.evaluate(() => Math.max(...[...document.querySelectorAll('h1 span, .sub')].map((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getBoundingClientRect().right;
    })));
    if (right > 1010) throw new Error(`${event.file}: the text runs to ${Math.round(right)} px, past the 1010 px margin`);
    await page.screenshot({ path: path.join(here, `${event.file}.png`) });
    console.log(`${event.file}.png`);
  }
  await page.setViewportSize({ width: 1600, height: 800 });
  await show('sheet', `<!doctype html><style>
    body{margin:0;width:1600px;height:800px;display:grid;grid-template-columns:repeat(4,1fr);background:#061a3a}
    img{width:400px;height:400px;display:block}</style>
    ${events.map((event) => `<img src="../${event.file}.png" alt="">`).join('')}`);
  await page.waitForFunction(() => [...document.images].every((img) => img.complete && img.naturalWidth));
  await page.screenshot({ path: path.join(here, 'sheet.png') });
  console.log('sheet.png');
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}
