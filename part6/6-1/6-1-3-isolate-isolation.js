/**
 * 예제 6.1.3 V8 Isolate 격리 확인
 *
 * 실행: node examples/part6/6-1/6-1-3-isolate-isolation.js
 *
 * 메인 스레드와 워커 스레드가 완전히 독립된 JavaScript 세계임을 확인한다.
 * 메인 스레드에서 counter = 100으로 설정해도 워커의 counter는 영향받지 않는다.
 */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

let counter = 0;

if (isMainThread) {
  counter = 100;
  console.log(`[메인] counter 초기화: ${counter}`);

  const worker = new Worker(fileURLToPath(import.meta.url));
  worker.on('message', (workerCounter) => {
    console.log(`[메인] 워커의 counter: ${workerCounter}`); // 1
    console.log(`[메인] 메인의 counter: ${counter}`);       // 100 (변경 없음)
  });
} else {
  // 워커는 별도 Isolate에서 초기화된다.
  // 모듈이 새로 실행되므로 counter는 초기값인 0에서 시작한다.
  counter++;
  parentPort.postMessage(counter); // 1
}
