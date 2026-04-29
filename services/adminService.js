import { engagementStats, lessons } from './mockData';

export function fetchEngagement() {
  return Promise.resolve(engagementStats);
}

export function addLesson(newLesson) {
  const lesson = {
    id: lessons.length + 1,
    ...newLesson
  };
  lessons.push(lesson);
  return Promise.resolve(lesson);
}

