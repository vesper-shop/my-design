import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { build } from "vite-plus";
import solid from "@solidjs/vite-plugin";
import { docs } from "@my-design/ui/docs";
import site from "../package.json" with { type: "json" };

const project = await mkdtemp(join(tmpdir(), "my-design-"));
after(() => rm(project, { recursive: true }));

const run = (cwd: string, ...args: string[]) =>
  execFileSync("pnpm", args, { cwd, stdio: ["ignore", "ignore", "inherit"] });

run("../../packages/ui", "pack", "--out", join(project, "ui.tgz"));
await writeFile(
  join(project, "package.json"),
  JSON.stringify({
    private: true,
    type: "module",
    dependencies: {
      "@my-design/ui": "file:ui.tgz",
      "@solidjs/web": site.dependencies["@solidjs/web"],
      "solid-js": site.dependencies["solid-js"],
      "@tailwindcss/cli": "4.3.5",
      tailwindcss: "4.3.5",
    },
  }),
);
run(project, "install", "--ignore-workspace", "--ignore-scripts");

await test("every component and the plain styles build", async () => {
  const entry = join(project, "index.js");
  await writeFile(
    entry,
    [
      "styles/index.css",
      "styles/components.css",
      "styles/themes.css",
      "theme",
      ...docs.map(({ id }) => id),
    ]
      .map((path) => `import "@my-design/ui/${path}";`)
      .join("\n"),
  );
  await build({
    configFile: false,
    root: project,
    logLevel: "error",
    plugins: [solid()],
    build: { rollupOptions: { input: entry } },
  });
});

await test("Tailwind makes a class for every group of tokens", async () => {
  const classes = {
    "bg-control": "var(--color-control)",
    "text-caption": "var(--text-caption)",
    "leading-reading": "var(--leading-reading)",
    "font-strong": "var(--weight-strong)",
    "max-w-measure": "var(--measure)",
    "rounded-lg": "var(--radius-lg)",
    "shadow-md": "var(--shadow-md)",
    "duration-fast": "var(--duration-fast)",
    "ease-out": "var(--ease-out)",
  };
  await writeFile(
    join(project, "tailwind.css"),
    `@import "tailwindcss";
@import "@my-design/ui/styles/tailwind.css";
@source inline("${Object.keys(classes).join(" ")}");`,
  );
  run(project, "exec", "tailwindcss", "-i", "tailwind.css", "-o", "out.css");
  const css = await readFile(join(project, "out.css"), "utf8");
  for (const [name, value] of Object.entries(classes)) {
    const rule = css.match(new RegExp(`^ *\\.${name} \\{[^}]*\\}`, "m"));
    assert.ok(rule, `No class ${name}`);
    assert.ok(rule[0].includes(value), `${name} does not use ${value}: ${rule[0]}`);
  }
});
