/**
 * 예제 6.1.9 구조화된 복제 vs Transferable 성능 비교
 *
 * 실행: node examples/part6/6-1/6-1-9-transfer-benchmark.js
 *
 * 같은 크기의 ArrayBuffer를 구조화된 복제와 Transferable로 각각 전달할 때의
 * 시간 차이를 측정한다. (워커 시작 비용을 제외하기 위해 영구 워커 사용)
 */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

if (isMainThread) {
  const worker = new Worker(fileURLToPath(import.meta.url));
  await new Promise((r) => worker.once('message', r)); // 워커 준비 대기

  const SIZES = [
    { label: '1MB',   bytes: 1   * 1024 * 1024 },
    { label: '10MB',  bytes: 10  * 1024 * 1024 },
    { label: '100MB', bytes: 100 * 1024 * 1024 },
  ];
  const ROUNDS = 5;

  console.log('크기    | 구조화된 복제 | Transferable | 비율');
  console.log('--------|--------------|--------------|------');

  for (const { label, bytes } of SIZES) {
    // 구조화된 복제 (복사)
    let copyTotal = 0;
    for (let i = 0; i < ROUNDS; i++) {
      const buf = new ArrayBuffer(bytes);
      const start = performance.now();
      worker.postMessage({ type: 'copy', buf });
      await new Promise((r) => worker.once('message', r));
      copyTotal += performance.now() - start;
    }

    // Transferable (소유권 이전)
    let transferTotal = 0;
    for (let i = 0; i < ROUNDS; i++) {
      const buf = new ArrayBuffer(bytes);
      const start = performance.now();
      worker.postMessage({ type: 'transfer', buf }, [buf]);
      await new Promise((r) => worker.once('message', r));
      transferTotal += performance.now() - start;
    }

    const copyAvg = (copyTotal / ROUNDS).toFixed(1);
    const xferAvg = (transferTotal / ROUNDS).toFixed(1);
    const ratio = (copyTotal / transferTotal).toFixed(1);
    console.log(
      `${label.padEnd(8)}| ${String(copyAvg + 'ms').padStart(12)} | ${String(xferAvg + 'ms').padStart(12)} | ${ratio}x`
    );
  }

  worker.terminate();
} else {
  parentPort.postMessage('ready');
  parentPort.on('message', () => parentPort.postMessage('done'));
}
