import assert from "node:assert/strict";
import test from "node:test";

import { appendLiveChartPoint } from "../components/liveRiskChartData.mjs";

function point(index) {
  return { time: `${index}`, current: index, limit: 200 };
}

test("appends live points without mutating existing chart data", () => {
  const existing = [point(1), point(2)];
  const nextPoint = point(3);

  const result = appendLiveChartPoint(existing, nextPoint);

  assert.deepEqual(result, [point(1), point(2), point(3)]);
  assert.notStrictEqual(result, existing);
  assert.deepEqual(existing, [point(1), point(2)]);
});

test("keeps the newest 50 points when the chart reaches its retention limit", () => {
  const existing = Array.from({ length: 50 }, (_, index) => point(index + 1));
  const nextPoint = point(51);

  const result = appendLiveChartPoint(existing, nextPoint);

  assert.equal(result.length, 50);
  assert.deepEqual(result, [...existing.slice(1), nextPoint]);
  assert.equal(result[0].time, "2");
  assert.equal(result.at(-1), nextPoint);
});
