/**
 * Sharding 패턴: 워커별 전용 영역에서 독립적으로 연산하고 최종 집계하는 예제
 *
 * 실행: node examples/part6/6-4/6-4-11-sharding.js
 */
import { Worker, isMainThread, workerData } from 'node:worker_threads';

const WORKERS = 4;
const ITERATIONS = 5_000_000;

if (isMainThread) {
  async function benchmark(mode) {
    // sharded: 워커별 독립 영역, 마지막에 집계
    // contended: 모든 워커가 같은 인덱스에 Atomics.add
    const shared = new SharedArrayBuffer(WORKERS * 4);
    const view = new Int32Array(shared);

    const workers = Array.from({ length: WORKERS }, (_, i) =>
      new Worker(import.meta.filename, {
        workerData: { shared, iterations: ITERATIONS, mode, workerIndex: i },
      }),
    );

    const start = performance.now();
    await Promise.all(workers.map((w) => new Promise((r) => w.on('exit', r))));
    const elapsed = performance.now() - start;

    // 집계
    let total = 0;
    if (mode === 'sharded') {
      // 각 워커의 결과를 합산한다 — 이 집계는 메인 스레드에서 한 번만 수행
      for (let i = 0; i < WORKERS; i++) {
        total += view[i]; // 워커가 끝난 뒤이므로 일반 읽기로 충분하다
      }
    } else {
      total = Atomics.load(view, 0);
    }

    return { elapsed: elapsed.toFixed(1), total };
  }

  const expected = WORKERS * ITERATIONS;

  // 워밍업
  await benchmark('contended');

  const contended = await benchmark('contended');
  console.log(`[Atomics.add 경합] ${contended.elapsed}ms (합계: ${contended.total.toLocaleString()})`);

  const sharded = await benchmark('sharded');
  console.log(`[Sharding + 집계]  ${sharded.elapsed}ms (합계: ${sharded.total.toLocaleString()})`);

  const ratio = (parseFloat(contended.elapsed) / parseFloat(sharded.elapsed)).toFixed(1);
  console.log(`\n기대값: ${expected.toLocaleString()}`);
  console.log(`Sharding이 ${ratio}배 빠름`);
} else {
  const { shared, iterations, mode, workerIndex } = workerData;
  const view = new Int32Array(shared);

  if (mode === 'sharded') {
    // 자기 전용 인덱스에 일반 쓰기 — 다른 워커와 공유하지 않으므로 Atomics 불필요
    let count = 0;
    for (let i = 0; i < iterations; i++) {
      count++;
    }
    view[workerIndex] = count;
  } else {
    // 모든 워커가 index 0에 Atomics.add
    for (let i = 0; i < iterations; i++) {
      Atomics.add(view, 0, 1);
    }
  }
}
