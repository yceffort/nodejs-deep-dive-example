/**
 * Atomics.wait()과 Atomics.notify()를 사용한 워커 간 동기화 예제
 *
 * 실행: node examples/ch06/6-4/6-4-9-atomics-wait-notify.js
 */
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';

// SharedArrayBuffer 레이아웃:
// index 0: 신호 (0 = 대기, 1 = 데이터 준비됨)
// index 1: 데이터

if (isMainThread) {
  const shared = new SharedArrayBuffer(8);
  const view = new Int32Array(shared);
  view[0] = 0; // 신호: 아직 준비되지 않음
  view[1] = 0; // 데이터: 비어 있음

  // 소비자 워커: 데이터가 준비될 때까지 대기한다
  const consumer = new Worker(import.meta.filename, {
    workerData: { shared, role: 'consumer' },
  });

  consumer.on('message', (msg) => console.log(`[메인] 소비자 결과: ${msg}`));

  // 1초 후 데이터를 준비한다
  setTimeout(() => {
    console.log('[메인] 데이터 준비 중...');
    Atomics.store(view, 1, 42); // 데이터 저장
    Atomics.store(view, 0, 1); // 신호: 준비됨
    const woken = Atomics.notify(view, 0, 1); // 대기 중인 워커 깨우기
    console.log(`[메인] notify 전송, 깨운 워커 수: ${woken}`);
  }, 1000);

  consumer.on('exit', () => console.log('[메인] 완료'));
} else {
  const { shared, role } = workerData;
  const view = new Int32Array(shared);

  if (role === 'consumer') {
    console.log('[소비자] 데이터 대기 중...');

    // view[0]이 0이면 notify()가 올 때까지 블로킹 대기한다
    const result = Atomics.wait(view, 0, 0);
    // result: 'ok' (notify로 깨어남), 'not-equal' (이미 값이 변경됨), 'timed-out'
    console.log(`[소비자] wait 결과: ${result}`);

    const data = Atomics.load(view, 1);
    console.log(`[소비자] 수신한 데이터: ${data}`);
    parentPort.postMessage(data);
  }
}
