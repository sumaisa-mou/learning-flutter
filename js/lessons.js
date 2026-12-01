import dartBasics from "../content/lessons/dart-basics/lesson.js";
import collectionsEnums from "../content/lessons/collections-enums/lesson.js";
import modelsJson from "../content/lessons/models-json/lesson.js";
import asyncRepository from "../content/lessons/async-repository/lesson.js";
import widgets from "../content/lessons/widgets/lesson.js";
import stateForms from "../content/lessons/state-forms/lesson.js";
import themeTokens from "../content/lessons/theme-tokens/lesson.js";
import riverpod from "../content/lessons/riverpod/lesson.js";
import goRouter from "../content/lessons/go-router/lesson.js";
import testing from "../content/lessons/testing/lesson.js";
import notifications from "../content/lessons/notifications/lesson.js";

export const lessons = [
  dartBasics,
  collectionsEnums,
  modelsJson,
  asyncRepository,
  widgets,
  stateForms,
  themeTokens,
  riverpod,
  goRouter,
  testing,
  notifications,
];

export function findLesson(id) {
  return lessons.find((lesson) => lesson.id === id);
}
