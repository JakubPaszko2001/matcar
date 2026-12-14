// Turns partner logos into uniform white marks on transparent backgrounds.
import sharp from "sharp";

const dir = "public/loga_firm";
const logos = [
  { input: "web.png", output: "west-auto-hub.webp", source: "alpha" },
  { input: "ankaja.png", output: "ankaja.webp", source: "light" },
  { input: "adampol.png", output: "adampol.webp", source: "alpha" },
  { input: "rosso.webp", output: "rosso-logo.webp", source: "light" },
];

for (const logo of logos) {
  const { data, info } = await sharp(`${dir}/${logo.input}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const pixels = Buffer.alloc(width * height * 4);
  let minX = width, minY = height, maxX = -1, maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      let alpha;
      if (logo.source === "alpha") {
        alpha = data[i + 3];
      } else {
        const luminance = data[i] * 0.2126 + data[i + 1] * 0.7152 + data[i + 2] * 0.0722;
        alpha = Math.max(0, Math.min(255, Math.round((248 - luminance) * 3.2 * (data[i + 3] / 255))));
      }
      pixels[i] = 255;
      pixels[i + 1] = 255;
      pixels[i + 2] = 255;
      pixels[i + 3] = alpha < 10 ? 0 : alpha;
      if (pixels[i + 3] > 10) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }
  await sharp(pixels, { raw: { width, height, channels: 4 } })
    .extract({ left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 })
    .resize({ height: 96, kernel: "lanczos3" })
    .webp({ lossless: true })
    .toFile(`${dir}/${logo.output}`);
  console.log(`Wrote ${dir}/${logo.output}`);
}
