/**
 * SharedArrayBuffer와 Atomics.compareExchange로 뮤텍스를 구현하는 예제
 *
 * 실행: node examples/part6/6-4/6-4-10-shared-mutex.js
 */
import { Worker, isMainThread, workerData } from 'node:worker_threads';

// SharedArrayBuffer 레이아웃:
// index 0: 뮤텍스 상태 (0 = 잠금 해제, 1 = 잠금)
// index 1: 공유 카운터

const LOCK = 0;
const COUNTER = 1;
const WORKERS = 4;
const ITERATIONS = 100_000;

function lock(view) {
  // compareExchange: 현재 값이 0(잠금 해제)이면 1(잠금)로 변경한다
  // 이미 1이면 0이 될 때까지 반복한다 (스핀락)
  while (Atomics.compareExchange(view, LOCK, 0, 1) !== 0) {
    // 스핀 대기: CPU를 양보하지 않는다
    // 실제로는 Atomics.wait을 사용하는 것이 효율적이다
  }
}

function unlock(view) {
  Atomics.store(view, LOCK, 0);
}

if (isMainThread) {
  async function runTest(useMutex) {
    const shared = new SharedArrayBuffer(8);
    const view = new Int32Array(shared);
    view[LOCK] = 0;
    view[COUNTER] = 0;

    const workers = Array.from({ length: WORKERS }, () =>
      new Worker(import.meta.filename, {
        workerData: { shared, iterations: ITERATIONS, useMutex },
      }),
    );

    await Promise.all(workers.map((w) => new Promise((r) => w.on('exit', r))));
    return view[COUNTER];
  }

  const expected = WORKERS * ITERATIONS;

  // 1) 뮤텍스 없이 (Atomics.add도 없이)
  const unsafe = await runTest(false);
  console.log(`[뮤텍스 없이] 결과: ${unsafe.toLocaleString()} / 기대값: ${expected.toLocaleString()}`);

  // 2) 뮤텍스 사용
  const safe = await runTest(true);
  console.log(`[뮤텍스 사용] 결과: ${safe.toLocaleString()} / 기대값: ${expected.toLocaleString()}`);
} else {
  const { shared, iterations, useMutex } = workerData;
  const view = new Int32Array(shared);

  for (let i = 0; i < iterations; i++) {
    if (useMutex) {
      lock(view);
      // 임계 구간: 비원자적 read-modify-write도 안전하다
      view[COUNTER] = view[COUNTER] + 1;
      unlock(view);
    } else {
      view[COUNTER] = view[COUNTER] + 1;
    }
  }
}
