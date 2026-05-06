/**
 * 예제 6.1.6 postMessage의 구조화된 복제: 복사 확인
 *
 * 실행: node examples/part6/6-1/6-1-6-postmessage-copy.js
 *
 * postMessage로 전달된 객체는 복사본이다.
 * 워커가 수정해도 메인의 원본은 변경되지 않는다.
 */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

if (isMainThread) {
  const data = { value: 1, items: [10, 20, 30] };

  const worker = new Worker(fileURLToPath(import.meta.url));
  worker.postMessage(data);

  worker.on('message', (modified) => {
    console.log('메인의 원본:', JSON.stringify(data));
    // → { "value": 1, "items": [10, 20, 30] }  (변경 없음)

    console.log('워커가 돌려준 복사본:', JSON.stringify(modified));
    // → { "value": 99, "items": [10, 20, 30, 99] }
    worker.terminate();
  });
} else {
  parentPort.on('message', (received) => {
    // received는 메인 데이터의 독립된 복사본이다.
    received.value = 99;
    received.items.push(99);
    parentPort.postMessage(received);
  });
}
