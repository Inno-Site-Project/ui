/*
 * Библиотеки компонентов как пакеты npm и отдельные репозитории.
 *
 *   node scripts/library.mjs build packages/ui            готовый пакет в packages/ui/package
 *   node scripts/library.mjs repo packages/ui ../ui-repo  содержимое отдельного репозитория
 *
 * В монорепозитории приложения берут исходники из src напрямую; пакет нужен только наружу.
 * Сам скрипт ничего не публикует: npm publish и git push запускает человек.
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";

const [command, dir = ".", target] = process.argv.slice(2);
const root = resolve(dir);
const read = (p) => readFileSync(p, "utf8");
const json = (p) => JSON.parse(read(p));
const save = (p, text) => (mkdirSync(dirname(p), { recursive: true }), writeFileSync(p, text));
const files = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(d, e.name)) : [join(d, e.name)]));
const docs = ["README.md", "CHANGELOG.md", "LICENSE", "THIRD_PARTY.md"];

const src = json(join(root, "package.json"));

/* Поля, по которым пакет находят. private остаётся у исходников: публикуется только собранная папка. */
const { name, version, description, keywords, license, repository, homepage, bugs } = src;
const about = { name, version, description, keywords, license, repository, homepage, bugs, type: "module" };

async function build() {
  const out = join(root, "package");
  rmSync(out, { recursive: true, force: true });

  const req = createRequire(join(root, "package.json"));
  execFileSync(process.execPath, [req.resolve("typescript/lib/tsc.js"), "-p", "tsconfig.build.json", "--outDir", join(out, "dist")], { cwd: root, stdio: "inherit" });

  // tsc оставляет пути без расширения, а Node и строгие сборщики требуют полный путь к файлу.
  for (const f of files(join(out, "dist"))) {
    const text = read(f);
    writeFileSync(
      f,
      text.replace(/((?:from|import)\s*\(?\s*["'])(\.{1,2}\/[^"']+)(["'])/g, (all, a, path, z) => {
        if (/\.(js|css|json)$/.test(path)) return all;
        const base = join(dirname(f), path);
        const ext = f.endsWith(".d.ts") ? ".d.ts" : ".js";
        if (existsSync(base + ext)) return `${a}${path}.js${z}`;
        if (existsSync(join(base, "index" + ext))) return `${a}${path}/index.js${z}`;
        throw new Error(`${f}: не найден ${path}`);
      }),
    );
  }

  // Стили: токены для проектов на Tailwind и один готовый файл для остальных.
  cpSync(join(root, "styles"), join(out, "styles"), { recursive: true });
  const tokens = join(out, "styles/tokens.css");
  writeFileSync(tokens, `${read(tokens).trimEnd()}\n\n/* Классы, из которых собраны компоненты */\n@source "../dist";\n`);
  const postcss = (await import(req.resolve("postcss"))).default;
  const tailwind = (await import(req.resolve("@tailwindcss/postcss"))).default;
  const from = join(root, "styles/_all.css");
  const all = `@import "tailwindcss" source(none);\n@import "tw-animate-css";\n@import "./tokens.css";\n@source "../src";\n`;
  const css = await postcss([tailwind({ base: root, optimize: { minify: true } })]).process(all, { from });
  save(join(out, "styles.css"), css.css);

  for (const f of docs) if (existsSync(join(root, f))) cpSync(join(root, f), join(out, f));
  const entry = (p) => ({ types: `./dist/${p}.d.ts`, default: `./dist/${p}.js` });
  save(
    join(out, "package.json"),
    JSON.stringify(
      {
        ...about,
        sideEffects: ["**/*.css"],
        main: "./dist/index.js",
        types: "./dist/index.d.ts",
        exports: { ".": entry("index"), "./next": entry("next"), "./components/*": entry("components/*"), "./lib/*": entry("lib/*"), "./styles.css": "./styles.css", "./styles/*": "./styles/*", "./package.json": "./package.json" },
        dependencies: src.dependencies,
        peerDependencies: src.peerDependencies,
        peerDependenciesMeta: src.peerDependenciesMeta,
      },
      null,
      2,
    ) + "\n",
  );
  const size = files(out).reduce((n, f) => n + statSync(f).size, 0);
  console.log(`${name} ${version}: ${out}, ${Math.round(size / 1024)} КБ, styles.css ${Math.round(css.css.length / 1024)} КБ`);
}

function repo() {
  if (!target) throw new Error("Укажите папку: library.mjs repo packages/ui ../ui-repo");
  const to = resolve(target);
  if (existsSync(to) && readdirSync(to).some((f) => f !== ".git")) throw new Error(`${to} не пустая`);
  const skip = /(^|\/)(node_modules|package|storybook-static)$/;
  cpSync(root, to, { recursive: true, filter: (f) => !skip.test(f.slice(root.length)) });
  cpSync(new URL(import.meta.url), join(to, "scripts/library.mjs"));
  save(
    join(to, "package.json"),
    JSON.stringify(
      {
        ...src,
        scripts: { ...src.scripts, build: "node scripts/library.mjs build .", check: "tsc -p tsconfig.json" },
      },
      null,
      2,
    ) + "\n",
  );
  save(join(to, ".gitignore"), "node_modules\npackage\nstorybook-static\n");
  save(
    join(to, ".github/workflows/ci.yml"),
    `name: CI
on: { push: { branches: [main] }, pull_request: {} }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 24 }
      - run: npm install --no-audit --no-fund
      - run: npm run check
      - run: npm run build
      - run: npm run build-storybook -- --quiet
`,
  );
  console.log(`${name}: репозиторий собран в ${to}`);
}

if (command === "build") await build();
else if (command === "repo") repo();
else {
  console.error("Команды: build <папка> | repo <папка> <куда>");
  process.exit(1);
}
