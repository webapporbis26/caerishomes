import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join, resolve, sep } from "node:path";
import sharp from "sharp";
import { normalizePath, type Plugin } from "vite";

// Keep source artwork intact. Let Vite fingerprint and serve each generated WebP.
function webpAssets(): Plugin {
  const assets = resolve("src/assets") + sep;
  const cache = resolve("node_modules/.cache/caeris-webp");
  const pending = new Map<string, Promise<void>>();
  return {
    name: "caeris-webp",
    enforce: "pre",
    async resolveId(id, importer) {
      if (!/\.(png|jpe?g|svg)$/i.test(id)) return;
      const file = id.startsWith("@/")
        ? resolve("src", id.slice(2))
        : resolve(importer ? dirname(importer) : ".", id);
      if (!file.startsWith(assets)) return;
      const hero = file === join(assets, "hero-residence.svg");
      if (!hero && /\.svg$/i.test(file)) return;

      this.addWatchFile(file);
      const input = await readFile(file);
      const hash = createHash("sha256").update(input).digest("hex").slice(0, 16);
      const name = basename(file).replace(/\.[^.]+$/, "");
      const output = join(cache, name + "-" + hash + ".webp");
      async function convert() {
        await mkdir(cache, { recursive: true });

        if (hero) {
          // Extract the original WebP without another lossy encode.
          const data = input.toString().match(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/);
          if (!data) throw new Error("Expected an embedded WebP in hero-residence.svg");
          await writeFile(output, Buffer.from(data[1], "base64"));
        } else {
          await sharp(input)
            .rotate()
            .webp({ quality: /\.png$/i.test(file) ? 86 : 76, effort: 5 })
            .toFile(output);
        }
      }
      // Multiple routes can import the same image in parallel.
      if (!pending.has(output))
        pending.set(
          output,
          convert().finally(() => pending.delete(output)),
        );
      await pending.get(output);
      return normalizePath(output);
    },
  };
}

export default defineConfig({
  nitro: false,
  plugins: [webpAssets()],
  tanstackStart: { spa: { enabled: true } },
});
