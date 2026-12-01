import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { lessons } from "../js/lessons.js";
import { runChecks } from "../js/checker.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];

function read(lesson, file) {
  const path = join(root, "content", "lessons", lesson.id, file);

  if (!existsSync(path)) {
    problems.push(`${lesson.id}: missing file ${file}`);
    return null;
  }

  return readFileSync(path, "utf8");
}

const ids = new Set();

for (const lesson of lessons) {
  if (ids.has(lesson.id)) {
    problems.push(`duplicate lesson id ${lesson.id}`);
  }

  ids.add(lesson.id);

  for (const section of lesson.sections) {
    if (section.code) {
      read(lesson, section.code.file);
    }
  }

  for (const [index, item] of lesson.quiz.entries()) {
    if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= item.options.length) {
      problems.push(`${lesson.id}: quiz ${index + 1} has an invalid answer index`);
    }
  }

  const { challenge } = lesson;
  const starter = read(lesson, challenge.starter);
  const solution = read(lesson, challenge.solution);

  if (starter === null || solution === null) {
    continue;
  }

  try {
    const solved = runChecks(solution, challenge.checks);
    const failed = solved.filter((item) => !item.ok);

    for (const item of failed) {
      problems.push(`${lesson.id}: the reference solution FAILS check "${item.desc}"`);
    }

    const starting = runChecks(starter, challenge.checks);

    if (starting.every((item) => item.ok)) {
      problems.push(`${lesson.id}: the starter already passes every check (exercise is pre-solved)`);
    }

    console.log(
      `${lesson.no}. ${lesson.id}: solution ${solved.length - failed.length}/${solved.length} checks, starter ${starting.filter((i) => i.ok).length}/${starting.length}`,
    );
  } catch (error) {
    problems.push(`${lesson.id}: a check regex is invalid (${error.message})`);
  }
}

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):`);
  problems.forEach((problem) => console.error(` - ${problem}`));
  process.exit(1);
}

console.log(`\nOK: ${lessons.length} lessons, all files exist, every solution passes its checks, no starter is pre-solved.`);
