import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const lessonsDir = join(root, "content", "lessons");
const projectDir = process.env.VERIFY_DIR ?? join(root, ".verify", "dart-check");

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, stdio: "inherit" });
  return result.status ?? 1;
}

function ensureProject() {
  if (existsSync(join(projectDir, "pubspec.yaml"))) {
    return;
  }

  mkdirSync(dirname(projectDir), { recursive: true });

  const steps = [
    ["flutter", ["create", "--empty", "--platforms=android", "--project-name", "lesson_check", projectDir], root],
    ["flutter", ["pub", "add", "material_ui", "flutter_riverpod", "go_router"], projectDir],
  ];

  for (const [command, args, cwd] of steps) {
    if (run(command, args, cwd) !== 0) {
      console.error(`Failed: ${command} ${args.join(" ")}`);
      process.exit(1);
    }
  }
}

function copyLessonFiles() {
  const libOut = join(projectDir, "lib", "lessons");
  const testOut = join(projectDir, "test", "lessons");
  rmSync(libOut, { recursive: true, force: true });
  rmSync(testOut, { recursive: true, force: true });

  let count = 0;

  for (const lesson of readdirSync(lessonsDir)) {
    const folder = join(lessonsDir, lesson);
    const name = lesson.replaceAll("-", "_");

    for (const file of readdirSync(folder)) {
      if (!file.endsWith(".dart") || file.startsWith("starter") || file.startsWith("fragment")) {
        continue;
      }

      const isTest = file.endsWith("_test.dart");
      const target = join(isTest ? testOut : libOut, name, file);
      mkdirSync(dirname(target), { recursive: true });
      cpSync(join(folder, file), target);
      count += 1;
    }
  }

  return count;
}

ensureProject();
const count = copyLessonFiles();
console.log(`\nChecking ${count} Dart files (examples and solutions)...\n`);

const analyze = run("flutter", ["analyze", "--no-fatal-infos"], projectDir);
const tests = run("flutter", ["test", "--concurrency=1", "test/lessons"], projectDir);

if (analyze !== 0 || tests !== 0) {
  console.error("\nDart verification FAILED");
  process.exit(1);
}

console.log("\nDart verification passed: every example and solution compiles, and the tests pass.");
