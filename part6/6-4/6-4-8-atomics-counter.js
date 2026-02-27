/**
 * SharedArrayBuffer에서 Atomics 없이 카운터를 증가시키면
 * 데이터 레이스가 발생하는 것을 보여주는 예제
 *
 * 실행: node examples/part6/6-4/6-4-8-atomics-counter.js
 */
import { Worker, isMainThread, workerData } from 'node:worker_threads';

const WORKERS = 4;
const ITERATIONS = 500_000;

if (isMainThread) {
  async function runTest(useAtomics) {
    const shared = new SharedArrayBuffer(4);
    const view = new Int32Array(shared);
    view[0] = 0;

    const workers = Array.from({ length: WORKERS }, () =>
      new Worker(import.meta.filename, {
        workerData: { shared, iterations: ITERATIONS, useAtomics },
      }),
    );

    await Promise.all(workers.map((w) => new Promise((r) => w.on('exit', r))));
    return view[0];
  }

  const expected = WORKERS * ITERATIONS;

  // 1) Atomics 없이
  const unsafe = await runTest(false);
  console.log(`[Atomics 없이] 결과: ${unsafe.toLocaleString()} / 기대값: ${expected.toLocaleString()}`);
  console.log(`  손실: ${(expected - unsafe).toLocaleString()}건 (${((1 - unsafe / expected) * 100).toFixed(2)}%)`);

  // 2) Atomics 사용
  const safe = await runTest(true);
  console.log(`\n[Atomics.add] 결과: ${safe.toLocaleString()} / 기대값: ${expected.toLocaleString()}`);
  console.log(`  손실: ${(expected - safe).toLocaleString()}건`);
} else {
  const { shared, iterations, useAtomics } = workerData;
  const view = new Int32Array(shared);

  for (let i = 0; i < iterations; i++) {
    if (useAtomics) {
      Atomics.add(view, 0, 1);
    } else {
      // read-modify-write: 원자적이지 않다
      view[0] = view[0] + 1;
    }
  }
}
