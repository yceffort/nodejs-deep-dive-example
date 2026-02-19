/**
 * 예제 6.1.5 워커 에러 전파
 *
 * 실행: node examples/part6/6-1/6-1-5-error-propagation.js
 *
 * 워커에서 발생한 uncaught exception이 메인 스레드의 worker.on('error')로
 * 전달되는 과정을 확인한다.
 */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

if (isMainThread) {
  const worker = new Worker(fileURLToPath(import.meta.url));

  worker.on('error', (err) => {
    console.log(`[메인] 에러 포착`);
    console.log(`  타입: ${err.constructor.name}`);
    console.log(`  메시지: ${err.message}`);
  });

  worker.on('exit', (code) => {
    console.log(`[메인] 워커 종료: code=${code}`);
    // code=1: 에러로 인한 비정상 종료
  });
} else {
  // 선언되지 않은 변수를 참조하면 ReferenceError가 발생한다.
  // 워커의 uncaughtException은 메인 스레드의 worker.on('error')로 전달된다.
  console.log(undeclaredVar); // eslint-disable-line no-undef
}
