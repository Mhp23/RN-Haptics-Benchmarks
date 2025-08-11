const now = () => (global.performance ? performance.now() : Date.now());

const percentile = (sorted: number[], p: number) => {
  const n = sorted.length;
  if (n === 0) return NaN;
  const k = Math.max(1, Math.min(n, Math.ceil(p * n)));
  return sorted[k - 1];
};

const stats = (arr: number[]) => {
  if (!arr.length) return {};
  const sorted = arr.slice().sort((a, b) => a - b);
  const n = arr.length;
  const sum = arr.reduce((s, x) => s + x, 0);
  const mean = sum / n;
  const median =
    n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  const p75 = percentile(sorted, 0.75);
  const p95 = percentile(sorted, 0.95);
  const min = sorted[0];
  const max = sorted[n - 1];
  const sq = arr.map((x) => (x - mean) ** 2);
  const std = Math.sqrt(sq.reduce((s, x) => s + x, 0) / (n - 1 || 1));
  return { count: n, mean, median, p75, p95, std, min, max };
};

export const performanceMeasure = async (
  label: string,
  func: () => Promise<void>,
  count = 200,
  { warmup = 20 } = {}
) => {
  for (let i = 0; i < warmup; ++i) {
    await func();
    await new Promise((r) => setTimeout(r, 5));
  }

  const schedTimes: number[] = [];
  const awaitTimes: number[] = [];

  for (let i = 0; i < count; ++i) {
    const t0 = now();
    const p = func();
    const t1 = now();
    schedTimes.push(t1 - t0);

    const t2 = now();
    await p;
    const t3 = now();
    awaitTimes.push(t3 - t2);

    await new Promise((r) => setTimeout(r, 2));
  }
  console.log(`[RESULT] ${label} — scheduling (ms):`, stats(schedTimes));
  console.log(`[RESULT] ${label} — awaited promise (ms):`, stats(awaitTimes));
};
