import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";
import { chromium } from "playwright-core";

const base = "http://127.0.0.1:3079";
const desktop = { width: 1240, height: 697 };
const mobile = { width: 390, height: 844 };
await mkdir(".preview", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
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

  const page = await browser.newPage({ reducedMotion: "reduce", viewport: desktop });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.setDefaultTimeout(8000);
  const shot = name => page.screenshot({ path: `.preview/${name}.png` });
  await page.goto(base, { waitUntil: "networkidle" });
  assert.equal(page.url(), base + "/pl");
  assert.equal(await page.locator("link[rel=canonical]").getAttribute("href"), "https://matcar.eu/pl");
  assert.equal((await fetch(base + "/unknown-language")).status, 404);
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  const robots = await (await fetch(base + "/robots.txt")).text();
  assert(robots.includes("Sitemap: https://matcar.eu/sitemap.xml"));
  assert.equal((await fetch(base + "/pl/nieznana-usluga")).status, 404);
  const crawler = await browser.newPage({ javaScriptEnabled: false, viewport: mobile, reducedMotion: "reduce" });
  const titles = new Set();
  const descriptions = new Set();
  const services = await page.locator("footer nav a").evaluateAll(links => links.map(link => link.pathname));
  assert.equal(services.length, 3);
  for (const path of ["/pl", ...services]) {
    const url = "https://matcar.eu" + path;
    assert(sitemap.includes(`<loc>${url}</loc>`));
    assert.equal((await crawler.goto(base + path)).status(), 200);
    assert.equal(await crawler.locator("html").getAttribute("lang"), "pl");
    assert.equal(await crawler.locator("h1").count(), 1);
    assert.equal(await crawler.locator("link[rel=canonical]").getAttribute("href"), url);
    assert.equal(await crawler.locator("link[hreflang=pl]").getAttribute("href"), url);
    assert.equal(await crawler.locator("link[hreflang=x-default]").getAttribute("href"), url);
    assert.equal(await crawler.locator('meta[property="og:url"]').getAttribute("content"), url);
    assert.equal(await crawler.locator('meta[property="og:image"]').getAttribute("content"), "https://matcar.eu/images/matcar.jpg");
    assert.doesNotMatch(await crawler.locator("meta[name=robots]").getAttribute("content"), /noindex/);
    const title = await crawler.title();
    const description = await crawler.locator("meta[name=description]").getAttribute("content");
    assert(title && description && !titles.has(title) && !descriptions.has(description));
    titles.add(title);
    descriptions.add(description);
    const graph = JSON.parse(await crawler.locator('script[type="application/ld+json"]').textContent())["@graph"];
    assert(graph.some(node => node["@type"] === "Organization" && node.name === "Matcar"));
    assert(graph.some(node => node["@type"] === "WebPage" && node.url === url));
    if (path !== "/pl") {
      assert(graph.some(node => node["@type"] === "Service" && node.url === url));
      assert(graph.some(node => node["@type"] === "BreadcrumbList"));
      assert.equal(await crawler.locator("main a.primary").first().getAttribute("href"), "#kontakt");
      assert.equal(await crawler.locator("#kontakt form").count(), 1);
      await crawler.locator(".guide-photo img").evaluate(img => img.decode());
      assert(await crawler.evaluate(() => document.documentElement.scrollWidth === window.innerWidth));
      await crawler.screenshot({ path: `.preview/${path.split("/").at(-1)}.png`, fullPage: true });
    }
    console.log("SEO OK", path);
  }
  await crawler.close();
  assert.equal((await fetch(base + "/images/matcar.jpg")).status, 200);

  for (const [width, height] of [[1240,697], [390,844], [320,568], [768,1024], [1440,900], [1920,1080]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    await page.locator("picture img").evaluate(img => img.decode());
    assert(await page.evaluate(() => document.documentElement.scrollWidth === window.innerWidth));
    await shot(width);
  }

  await page.setViewportSize(desktop);
  await page.locator(".work-grid").scrollIntoViewIfNeeded();
  await page.locator(".tile img").evaluateAll(images => Promise.all(images.map(img => img.decode())));
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.locator(".testimonial img").evaluate(img => img.decode());
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({path: ".preview/home-wide.png", fullPage: true});
  await page.setViewportSize(mobile);
  await page.screenshot({path: ".preview/home-mobile.png", fullPage: true});
  await page.setViewportSize(desktop);
  for (const name of ["premium", "sport", "scania"]) {
    await page.locator(".frames button").last().click();
    await page.locator(`picture.shown img[src="/images/${name}.webp"]`).waitFor();
    await shot(name);
  }
  await page.locator(".frames button").first().click();
  await page.locator('picture.shown img[src="/images/sport.webp"]').waitFor();
  await page.locator(".frames button").last().click();
  await page.locator('picture.shown img[src="/images/scania.webp"]').waitFor();
  await page.locator(".actions .secondary").click();
  await page.locator(".tile img").evaluateAll(images => Promise.all(images.map(img => img.decode())));
  await shot("gallery");
  await page.locator(".expand-projects button").click();
  assert.equal(await page.locator(".tile").count(), 6);
  await page.locator(".expand-projects button").click();
  assert.equal(await page.locator(".tile").count(), 4);
  await page.locator(".tile").first().click();
  await page.keyboard.press("ArrowRight");
  const enlarged = page.locator("dialog figure > div:first-child img");
  assert.equal(await enlarged.getAttribute("src"), "/images/salon.webp");
  await page.locator(".filmstrip button").nth(2).click();
  assert.equal(await enlarged.getAttribute("src"), "/images/audi.webp");
  await page.keyboard.press("Escape");
  await page.locator('header a[href="#o-firmie"]').click();
  await page.locator(".europe img").evaluate(img => img.decode());
  await shot("about");
  await page.locator(".about a").click();
  await shot("offer");
  await page.locator("summary").first().click();
  await page.locator("details[open] a").click();
  await page.waitForURL(base + services[0]);
  await page.locator(".blueprint svg").waitFor();
  await shot("service");
  for (const [i, slug] of services.entries()) {
    await page.waitForURL(base + slug);
    await page.locator(".guide-photo img").evaluate(img => img.decode());
    await page.screenshot({ path: `.preview/service-${i}.png`, fullPage: true });
    for (const width of [320, 390, 820, 900, 1440]) {
      await page.setViewportSize({width, height: 844});
      assert(await page.evaluate(() => document.documentElement.scrollWidth === window.innerWidth));
    }
    await page.setViewportSize(desktop);
    const pins = page.locator(".pin");
    await pins.nth(2).click();
    assert.equal(await page.locator(".spec-tabs button").nth(2).getAttribute("aria-pressed"), "true");
    await page.locator(".spec-tabs button").nth(1).click();
    assert.equal(await pins.nth(1).getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator(".cargo-types button").nth(i).getAttribute("aria-pressed"), "true");
    if (i < services.length - 1) await page.locator(".switch-service a").last().click();
  }
  await page.locator("main a.primary").first().click();
  await page.waitForURL(base + services.at(-1) + "#kontakt");
  await page.waitForFunction(() => document.querySelector("#kontakt").getBoundingClientRect().top < 120);

  await page.locator(".mini").click();
  await shot("contact");
  await page.locator("#copy").click();
  assert.equal(await page.locator("form").evaluate(form => form.checkValidity()), false);
  const fields = { from: "Białystok", to: "Paryż", date: "2030-06-12", name: "Test", phone: "123456789", load: "Audi" };
  for (const [name, value] of Object.entries(fields)) {
    await page.locator(`[name="${name}"]`).fill(value);
  }
  await page.locator(".swap").click();
  assert.equal(await page.locator('[name="from"]').inputValue(), fields.to);
  await page.locator(".swap").click();
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
    value: { writeText: async text => { window.testCopy = text; } },
  }));
  await page.locator("#copy").click();
  assert.match(await page.evaluate(() => window.testCopy), /Paryż/);
  assert.match(await page.evaluate(() => window.testCopy), /Transport jachtów/);
  await page.locator(".cargo-types button").first().click();
  await page.locator("#copy").click();
  assert.match(await page.evaluate(() => window.testCopy), /Transport samochodów/);
  await page.goto(base + "/pl", { waitUntil: "networkidle" });

  await page.setViewportSize(mobile);
  await page.locator(".toggle").click();
  await page.locator('nav a[href="#start"]').click();
  assert.equal(await page.locator("header nav").isVisible(), false);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload({ waitUntil: "networkidle" });
  await page.locator(".actions .primary").click();
  await page.waitForFunction(() => document.querySelector("#kontakt").getBoundingClientRect().top < 120);
  assert.deepEqual(errors, []);
  console.log("Matcar – OK");
} finally {
  server.kill();
  await browser.close();
}
