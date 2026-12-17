import { chapters } from './data/chapters.js';

// Prototyp postupu. Později jej napojíme na vyhodnocení skutečných misí.
export const allMissions = chapters.flatMap((chapter) =>
  chapter.missions.map((mission) => ({ mission, chapter })),
);

export const TOTAL_MISSIONS = allMissions.length;

export function nextUnlockedId(reviewedIds) {
  const reviewed = new Set(reviewedIds);
  for (const { mission } of allMissions) {
    if (!reviewed.has(mission.id)) return mission.id;
  }
  return TOTAL_MISSIONS + 1;
}

export function getMissionById(id) {
  return allMissions.find(({ mission }) => mission.id === id) || null;
}

export function isChapterUnlocked(chapter, unlockedMissionId) {
  return chapter.missions[0].id <= unlockedMissionId;
}
