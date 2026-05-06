/**
 * 예제 7.2.5 Worker 스레드에서 메인 스레드로의 에러 전파
 *
 * Worker 'error' 리스너 유무에 따라 에러가 메인 스레드의
 * uncaughtException까지 전파되는지 확인한다.
 *
 * 실행: node examples/part7/7-2/7-2-5-worker-propagation.js
 */
import { Worker, isMainThread, workerData } from 'node:worker_threads';

if (isMainThread) {
  process.on('uncaughtException', (err) => {
    console.error(`[메인 uncaughtException] ${err.message}`);
  });

  // 시나리오 1: Worker 'error' 리스너가 있는 경우
  const worker1 = new Worker(import.meta.filename, {
    workerData: { scenario: 1 },
  });
  worker1.on('error', (err) => {
    console.log(`[Worker error 리스너] ${err.message}`);
  });

  // 시나리오 2: Worker 'error' 리스너가 없는 경우
  setTimeout(() => {
    new Worker(import.meta.filename, {
      workerData: { scenario: 2 },
    });
    // 'error' 리스너 미등록. 메인 스레드의 uncaughtException으로 전파
  }, 500);
} else {
  setTimeout(() => {
    throw new Error(`Worker 시나리오 ${workerData.scenario} 에러`);
  }, 100);
}
