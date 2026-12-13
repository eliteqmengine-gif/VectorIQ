/**
 * @typedef {{ time: string, current: number, limit: number }} ChartPoint
 */

/**
 * @param {ChartPoint[]} points
 * @param {ChartPoint} newPoint
 * @returns {ChartPoint[]}
 */
export function appendLiveChartPoint(points, newPoint) {
  return [...points.slice(-49), newPoint];
}
