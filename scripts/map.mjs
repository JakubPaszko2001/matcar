// Natural Earth coastlines from world-atlas. Only the local dot mask ships to the browser.
import { readFile } from "node:fs/promises";
import { feature } from "topojson-client";
import sharp from "sharp";

const atlas = JSON.parse(await readFile("node_modules/world-atlas/land-50m.json", "utf8"));
const land = feature(atlas, atlas.objects.land).features[0].geometry;
const width = 820, height = 660;
const svg = body => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${body}</svg>`);
const paths = land.coordinates.flat().map(ring =>
  "M" + ring.map(([lon, lat]) => `${Math.round(400 + (lon - 11) * 14)} ${Math.round(306 + (50 - lat) * 21)}`).join("L") + "Z"
);
const mask = await sharp(svg(`<path fill-rule="evenodd" d="${paths.join("")}"/>`)).extractChannel("alpha").raw().toBuffer();
const dots = [];
for (let y = 3; y < height; y += 6) {
  for (let x = 3; x < width; x += 6) {
    if (mask[y * width + x] > 128) dots.push(`<circle cx="${x}" cy="${y}" r="1.65" fill="#83a8b9"/>`);
  }
}
await sharp(svg(dots.join("")), { density: 144 }).webp({ lossless: true }).toFile("public/images/europa.webp");
