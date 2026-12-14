// Quick local Core Web Vitals check for the home page.
import { spawn } from "node:child_process";
import { setTimeout as wait } from "node:timers/promises";
import { chromium } from "playwright-core";

const base = "http://127.0.0.1:3079";
const server = spawn(process.execPath, [
  "node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3079",
], { windowsHide: true, stdio: "inherit" });

try {
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) throw Error("Server failed to start");
    const response = await fetch(base).catch(() => null);
    if (response?.ok) break;
    await wait(200);
  }
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  for (const [name, viewport] of [["desktop", { width: 1240, height: 697 }], ["mobile", { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport });
    await page.addInitScript(() => {
      window.__vitals = { lcp: [], cls: 0 };
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          window.__vitals.lcp.push({
            time: entry.startTime,
            size: entry.size,
            url: entry.url,
            tag: entry.element?.tagName,
            alt: entry.element?.getAttribute?.("alt"),
          });
        }
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__vitals.cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(base + "/pl", { waitUntil: "networkidle" });
    await wait(1000);
    const data = await page.evaluate(() => ({
      lcp: window.__vitals.lcp.at(-1),
      cls: window.__vitals.cls,
      hero: performance.getEntriesByType("resource")
        .filter(entry => /\/images\/(scania|premium|sport)/.test(entry.name))
        .map(entry => ({ name: entry.name, transferSize: entry.transferSize, duration: Math.round(entry.duration) })),
    }));
    console.log(name, JSON.stringify(data));
    await page.close();
  }
  await browser.close();
} finally {
  server.kill();
}
