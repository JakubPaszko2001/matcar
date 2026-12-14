import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const dir = "public/images";
await mkdir(dir, { recursive: true });
const photos = {
  scania: "09.15.43 (5)",
  premium: "09.05.37 (1)",
  sport: "09.15.41 (4)",
  highway: "09.15.47 (5)",
  flota: "09.15.49",
  ferrari: "09.15.47 (2)",
  audi: "09.15.51 (2)",
  noc: "09.15.43 (4)",
  suv: "09.15.48",
  salon: "09.15.45 (3)",
  lamborghini: "09.05.37",
};

// Blend the sky across the roadside sign behind the title in this specific frame.
async function softenBackdrop(source) {
  const { data, info } = await source.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const clamp = n => Math.max(0, Math.min(1, n));
  for (let y = 214; y < 480; y++) {
    const row = y * width * channels;
    for (let c = 0; c < channels; c++) {
      const sample = x => data[row + channels * x + c];
      for (let x = 290; x < 640; x++) {
        const mix = (x - 290) / 350;
        const sky = sample(290) * (1 - mix) + sample(640) * mix;
        const alpha = clamp(Math.min((x - 290) / 40, (640 - x) / 40, (y - 214) / 34, (480 - y) / 6));
        data[row + channels * x + c] = Math.round(sample(x) * (1 - alpha) + sky * alpha);
      }
    }
  }
  return sharp(data, { raw: { width, height, channels } });
}

for (const [name, file] of Object.entries(photos)) {
  const source = sharp(`zdjecia/WhatsApp Image 2026-10-01 at ${file}.jpeg`).autoOrient();
  const photo = name === "scania" ? await softenBackdrop(source) : source;
  const save = async (source, suffix, width, quality) => {
    await source.clone().resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(`${dir}/${name}${suffix}.webp`);
    await source.clone().resize({ width, withoutEnlargement: true }).avif({ quality: 50, effort: 3 }).toFile(`${dir}/${name}${suffix}.avif`);
  };
  if (name !== "flota") await save(photo, "", 1600, name === "scania" ? 89 : 84);
  if (name === "scania") {
    await photo.clone().resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile(`${dir}/matcar.jpg`);
    await save(photo.extract({ left: 480, top: 100, width: 1120, height: 1050 }), "-mobile", 960, 84);
  } else if (name === "premium" || name === "sport") {
    const left = name === "premium" ? 1000 : 560;
    const top = name === "premium" ? 65 : 100;
    await save(photo.extract({ left, top, width: 1000, height: 1000 }), "-mobile", 880, 82);
  } else {
    await save(photo, "-small", name === "flota" ? 980 : 720, 80);
  }
}
