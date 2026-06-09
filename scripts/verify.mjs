import { chromium } from "playwright";
import fs from "fs";

const OUT = "./scripts/shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 430, height: 900 }, deviceScaleFactor: 2 });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

const shot = (n) => page.screenshot({ path: `${OUT}/${n}.png` });

await page.goto("http://localhost:5173");
await page.waitForLoadState("networkidle");
await page.waitForTimeout(500);
await shot("01_welcome");

await page.click("text=Get Started");
await page.waitForTimeout(500);
await shot("02_teams");

await page.click("text=Saskatchewan Roughriders");
await page.click("text=Toronto Argonauts");
await page.waitForTimeout(300);
await shot("03_teams_selected");

await page.click(".ob-footer button:has-text('Continue')");
await page.waitForTimeout(400);
await shot("04_players");

const picks = page.locator(".player-pick");
const n = await picks.count();
if (n >= 2) { await picks.nth(0).click(); await picks.nth(1).click(); }
await page.waitForTimeout(300);
await shot("05_players_selected");

await page.fill(".player-search input", "rourke");
await page.waitForTimeout(300);
await shot("06_players_search");
await page.fill(".player-search input", "");

await page.click(".ob-footer button:has-text('Continue')");
await page.waitForTimeout(400);
await shot("07_notifications");

await page.click("text=Enable Notifications");
await page.waitForTimeout(500);
await shot("08_allset");

await page.click("text=Enter the app");
await page.waitForTimeout(800);
await shot("09_home");

await page.locator(".stories-row .story-item").first().click();
await page.waitForTimeout(700);
await shot("10_story");
await page.click(".story-close");
await page.waitForTimeout(300);

await page.click(".tab-btn:has-text('Moments')");
await page.waitForTimeout(500);
await shot("11_moments");

await page.click(".tab-btn:has-text('Schedule')");
await page.waitForTimeout(400);
await shot("12_schedule");
await page.click("text=Standings");
await page.waitForTimeout(300);
await shot("13_standings");
await page.click("text=My Teams");
await page.waitForTimeout(300);
await shot("14_myteams");

await page.click(".tab-btn:has-text('Shop')");
await page.waitForTimeout(400);
await shot("15_shop");

await page.click(".tab-btn:has-text('Profile')");
await page.waitForTimeout(400);
await shot("16_profile");

await browser.close();
console.log("ERRORS:", errors.length ? errors : "none");
