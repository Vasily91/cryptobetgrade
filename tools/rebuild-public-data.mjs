import { execFileSync } from "node:child_process";
import { copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
for (const script of ["extract-data", "patch-dashboard", "gen-complaints-index", "gen-hero", "gen-hero-search", "gen-sitemap"]) {
  execFileSync(process.execPath, [`tools/${script}.mjs`], { cwd: root, stdio: "inherit" });
  if (script === "extract-data") copyFileSync(new URL("./extracted-data.json", import.meta.url), new URL("../data.json", import.meta.url));
}
