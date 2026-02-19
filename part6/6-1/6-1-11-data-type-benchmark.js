/**
 * 예제 6.1.11 데이터 유형별 직렬화 오버헤드
 *
 * 실행: node examples/part6/6-1/6-1-11-data-type-benchmark.js
 *
 * 같은 양의 숫자 데이터를 Array<number>와 Float64Array로 전달할 때의
 * 비용 차이를 측정한다. 숫자 데이터는 TypedArray가 훨씬 빠르다.
 */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

if (isMainThread) {
  const worker = new Worker(fileURLToPath(import.meta.url));
  await new Promise((r) => worker.once('message', r)); // 워커 준비 대기

  const N = 100_000;
  const ROUNDS = 10;

  const cases = [
    {
      label: `Array<number> ${N}개`,
      make: () => Array.from({ length: N }, (_, i) => i),
      transfer: false,
    },
    {
      label: `Float64Array ${N}개 (구조화된 복제)`,
      make: () => new Float64Array(N),
      transfer: false,
    },
    {
      label: `Float64Array ${N}개 (Transferable)`,
      make: () => new Float64Array(N),
      transfer: true,
    },
  ];

  console.log('데이터 유형                              | 평균(ms)');
  console.log('-----------------------------------------|--------');

  for (const { label, make, transfer } of cases) {
    let total = 0;
    for (let i = 0; i < ROUNDS; i++) {
      const data = make();
      const start = performance.now();
      worker.postMessage(data, transfer ? [data.buffer] : []);
      await new Promise((r) => worker.once('message', r));
      total += performance.now() - start;
    }
    const avg = (total / ROUNDS).toFixed(2);
    console.log(`${label.padEnd(41)}| ${String(avg + 'ms').padStart(6)}`);
  }

  worker.terminate();
} else {
  parentPort.postMessage('ready');
  parentPort.on('message', () => parentPort.postMessage('done'));
}
