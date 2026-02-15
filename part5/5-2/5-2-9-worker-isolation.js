/**
 * Worker Threads를 이용한 코드 격리
 *
 * 실행: node examples/part5/5-2/5-2-9-worker-isolation.js
 */
import { Worker } from 'node:worker_threads';

// 신뢰할 수 없는 코드를 Worker에서 실행
const worker = new Worker(`
  // 이 코드는 별도의 스레드에서 실행된다
  // process에 접근할 수 있지만, 메인 스레드의 process와는 별개다
  const { parentPort } = require('worker_threads');
  try {
    const result = eval('2 + 2');
    parentPort.postMessage({ success: true, result });
  } catch (err) {
    parentPort.postMessage({ success: false, error: err.message });
  }
`, { eval: true });

worker.on('message', (msg) => console.log('결과:', msg));
worker.on('error', (err) => console.log('에러:', err.message));
