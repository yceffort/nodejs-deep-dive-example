/**
 * 예제 6.1.4 워커 생명 주기 이벤트
 *
 * 실행: node examples/part6/6-1/6-1-4-worker-lifecycle.js
 *
 * online, message, exit 이벤트의 발생 순서와 타이밍을 확인한다.
 */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

if (isMainThread) {
  const start = performance.now();
  const ts = () => `+${(performance.now() - start).toFixed(0)}ms`.padStart(8);

  console.log(`[${ts()}] new Worker() 호출`);
  const worker = new Worker(fileURLToPath(import.meta.url));

  worker.on('online', () => {
    console.log(`[${ts()}] online: 워커 JavaScript 실행 시작`);
  });
  worker.on('message', (msg) => {
    console.log(`[${ts()}] message: "${msg}"`);
  });
  worker.on('exit', (code) => {
    console.log(`[${ts()}] exit: code=${code}`);
  });
} else {
  parentPort.postMessage('초기화 완료');
  // 할 일이 없으면 이벤트 루프가 비어 자연 종료된다.
}
