import { Resvg } from "@resvg/resvg-js";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
for (const width of [192, 512]) {
  const icon = new Resvg(readFileSync("public/lulu.svg"), {
    fitTo: { mode: "width", value: width },
  });
  writeFileSync("dist/icon-" + width + ".png", icon.render().asPng());
}
const files = readdirSync("dist", { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && f.name !== "sw.js")
  .map((f) =>
    (f.parentPath + "/" + f.name)
      .replaceAll("\\", "/")
      .replace(/^dist\//, "./"),
  )
  .sort();
const code = readFileSync("worker.js", "utf8");
const hash = createHash("sha256").update(code);
for (const f of files) hash.update(f).update(readFileSync("dist/" + f));
writeFileSync(
  "dist/sw.js",
  'const version="' +
    hash.digest("hex").slice(0, 16) +
    '",files=' +
    JSON.stringify(files) +
    ";\n" +
    code,
);
