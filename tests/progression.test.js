import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chapters } from '../src/data/chapters.js';
import { scenarioPreviews } from '../src/data/scenarios.js';
import { allMissions, getMissionById, isChapterUnlocked, nextUnlockedId, TOTAL_MISSIONS } from '../src/utils.js';

test('pět kapitol, přesně patnáct misí a patnáct popsaných scénářů', () => {
  assert.equal(chapters.length, 5);
  assert.equal(TOTAL_MISSIONS, 15);
  assert.deepEqual(allMissions.map(({ mission }) => mission.id), Array.from({ length: 15 }, (_, i) => i + 1));
  assert.equal(Object.keys(scenarioPreviews).length, 15);
  for (const { mission } of allMissions) assert.ok(scenarioPreviews[mission.id]?.task);
});

test('první mise je přístupná; další až po prohlédnutí předchozích', () => {
  assert.equal(nextUnlockedId([]), 1);
  for (let completed = 0; completed <= 15; completed += 1) {
    const reviewedIds = Array.from({ length: completed }, (_, i) => i + 1);
    assert.equal(nextUnlockedId(reviewedIds), completed + 1);
  }
});

test('kapitoly se odemykají po trojicích misí', () => {
  for (const chapter of chapters) {
    const firstId = chapter.missions[0].id;
    assert.equal(isChapterUnlocked(chapter, firstId), true);
    if (firstId > 1) assert.equal(isChapterUnlocked(chapter, firstId - 1), false);
  }
  assert.equal(getMissionById(16), null);
});
