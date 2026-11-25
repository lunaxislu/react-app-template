#!/usr/bin/env node
import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  cpSync,
} from "node:fs";
import path from "node:path";

const name = process.argv[2];

if (!name) {
  console.error("사용법: pnpm new <프로젝트-이름>");
  process.exit(1);
}
if (!/^\d+[A-Za-z0-9가-힣_-]*$/u.test(name)) {
  console.error(
    "프로젝트 이름은 숫자로 시작하고, 영문 대소문자, 한글, 숫자, 하이픈(-), 언더바(_)만 사용할 수 있습니다.",
  );
  process.exit(1);
}

const number = name.match(/^\d+/u)[0];

const root = process.cwd();
const templateDir = path.join(root, "apps", "_template");
const targetDir = path.join(root, "apps", name);

if (existsSync(targetDir)) {
  console.error(`apps/${name} 폴더가 이미 존재합니다.`);
  process.exit(1);
}

mkdirSync(path.join(targetDir, "src"), { recursive: true });
cpSync(path.join(templateDir, "public"), path.join(targetDir, "public"), {
  recursive: true,
});

writeFileSync(
  path.join(targetDir, "tsconfig.json"),
  readFileSync(path.join(templateDir, "tsconfig.json"), "utf-8").replace(
    "__APP_NAME__",
    name,
  ),
);

writeFileSync(
  path.join(targetDir, "index.html"),
  readFileSync(path.join(templateDir, "index.html"), "utf-8").replace(
    "__APP_NAME__",
    name,
  ),
);

writeFileSync(
  path.join(targetDir, "src", "main.tsx"),
  readFileSync(path.join(templateDir, "src", "main.tsx"), "utf-8"),
);

cpSync(
  path.join(templateDir, "src", "index.css"),
  path.join(targetDir, "src", "index.css"),
);

writeFileSync(
  path.join(targetDir, "src", "App.tsx"),
  readFileSync(path.join(templateDir, "src", "App.tsx"), "utf-8").replace(
    "__APP_NAME__",
    name,
  ),
);

const pkgPath = path.join(root, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
pkg.scripts[`dev:${number}`] = `APP=${name} vite`;
pkg.scripts[`build:${number}`] =
  `tsc -p apps/${name}/tsconfig.json && APP=${name} vite build`;
pkg.scripts[`preview:${number}`] = `APP=${name} vite preview`;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");

console.log(`apps/${name} 생성 완료`);
console.log(`  pnpm dev:${number} 로 실행하세요.`);
