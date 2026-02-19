/**
 * 예제 6.1.8 SharedArrayBuffer: 메모리 직접 공유
 *
 * 실행: node examples/part6/6-1/6-1-8-shared-array-buffer.js
 *
 * SharedArrayBuffer는 복사 없이 모든 스레드가 같은 메모리를 공유한다.
 * 워커가 값을 쓰면 메인 스레드에서 즉시 읽을 수 있다.
 * (단일 쓰기 환경. 경쟁 조건은 6.4절 Atomics에서 다룬다.)
 */
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

if (isMainThread) {
  const shared = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT * 2);
  const view = new Int32Array(shared);
  view[0] = 0; // counter
  view[1] = 0; // done flag

  console.log(`[메인] 초기 counter: ${view[0]}`);

  const worker = new Worker(fileURLToPath(import.meta.url), {
    workerData: { shared },
  });

  worker.on('exit', () => {
    // 워커 종료 후 메인 스레드에서 SharedArrayBuffer를 읽는다.
    console.log(`[메인] 워커 종료 후 counter: ${view[0]}`);
    // → 10000  (워커가 직접 써넣은 값)
  });
} else {
  const view = new Int32Array(workerData.shared);
  for (let i = 0; i < 10_000; i++) {
    view[0]++; // 메인 스레드의 메모리에 직접 쓴다.
  }
}
