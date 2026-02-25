/**
 * Cache line contention 벤치마크:
 * 같은 캐시 라인에 집중된 원자적 연산 vs 분산된 원자적 연산의 성능 차이를 측정한다
 *
 * 실행: node examples/part6/6-4/6-4-10-cache-contention.js
 */
import { Worker, isMainThread, workerData } from 'node:worker_threads';

const WORKERS = 4;
const ITERATIONS = 5_000_000;
// 캐시 라인 크기는 대부분의 x86/ARM 프로세서에서 64바이트다
// Int32Array의 각 요소는 4바이트이므로, 16개 요소가 하나의 캐시 라인에 들어간다
const CACHE_LINE_INTS = 16; // 64바이트 / 4바이트 = 16개

if (isMainThread) {
  async function benchmark(mode) {
    // 모든 워커가 같은 인덱스를 사용하는 경우 (contended)
    // 워커별 다른 인덱스를 사용하는 경우 (uncontended)
    // 충분한 공간을 확보한다 — 워커 수 × 캐시 라인 크기
    const bufferSize = WORKERS * CACHE_LINE_INTS * 4;
    const shared = new SharedArrayBuffer(bufferSize);
    const view = new Int32Array(shared);

    const workers = Array.from({ length: WORKERS }, (_, i) =>
      new Worker(import.meta.filename, {
        workerData: {
          shared,
          iterations: ITERATIONS,
          mode,
          workerIndex: i,
          cacheLineInts: CACHE_LINE_INTS,
        },
      }),
    );

    const start = performance.now();
    await Promise.all(workers.map((w) => new Promise((r) => w.on('exit', r))));
    const elapsed = performance.now() - start;

    // 결과 합산
    let total = 0;
    if (mode === 'contended') {
      total = Atomics.load(view, 0);
    } else {
      for (let i = 0; i < WORKERS; i++) {
        total += Atomics.load(view, i * CACHE_LINE_INTS);
      }
    }

    return { elapsed: elapsed.toFixed(1), total };
  }

  const expected = WORKERS * ITERATIONS;

  // 워밍업
  await benchmark('contended');

  const contended = await benchmark('contended');
  console.log(`[경합] ${contended.elapsed}ms (합계: ${contended.total.toLocaleString()} / 기대값: ${expected.toLocaleString()})`);

  const padded = await benchmark('padded');
  console.log(`[분산] ${padded.elapsed}ms (합계: ${padded.total.toLocaleString()} / 기대값: ${expected.toLocaleString()})`);

  const ratio = (parseFloat(contended.elapsed) / parseFloat(padded.elapsed)).toFixed(1);
  console.log(`\n경합 시 ${ratio}배 느림`);
} else {
  const { shared, iterations, mode, workerIndex, cacheLineInts } = workerData;
  const view = new Int32Array(shared);

  // contended: 모든 워커가 index 0에 집중
  // padded: 각 워커가 캐시 라인 간격으로 떨어진 자기 영역 사용
  const index = mode === 'contended' ? 0 : workerIndex * cacheLineInts;

  for (let i = 0; i < iterations; i++) {
    Atomics.add(view, index, 1);
  }
}
