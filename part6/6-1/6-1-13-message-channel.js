/**
 * 예제 6.1.13 MessageChannel: 워커 간 직접 통신
 *
 * 실행: node examples/part6/6-1/6-1-13-message-channel.js
 *
 * MessageChannel은 서로 연결된 두 MessagePort를 만든다.
 * 메인 스레드는 각 포트를 워커에게 이전(transfer)하고,
 * 이후 두 워커는 메인 스레드를 거치지 않고 직접 메시지를 교환한다.
 *
 * 파이프라인: 메인 → 워커A (각 원소 제곱) → 워커B (합산) → 메인
 */
import { Worker, isMainThread, MessageChannel, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

if (isMainThread) {
  const { port1, port2 } = new MessageChannel();

  // 워커 A: 숫자 배열을 받아 각 원소를 제곱하고 port1을 통해 워커 B로 직접 전달
  const workerA = new Worker(fileURLToPath(import.meta.url), {
    workerData: { role: 'A', port: port1 },
    transferList: [port1],
  });

  // 워커 B: 워커 A에서 직접 데이터를 받아 합산 후 메인으로 보고
  const workerB = new Worker(fileURLToPath(import.meta.url), {
    workerData: { role: 'B', port: port2 },
    transferList: [port2],
  });

  workerB.on('message', (sum) => {
    console.log(`[메인] 최종 결과: ${sum}`);
    // 1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 1 + 4 + 9 + 16 + 25 = 55
    Promise.all([workerA.terminate(), workerB.terminate()]);
  });

  // 메인 → 워커 A로 작업 데이터 전송
  workerA.postMessage([1, 2, 3, 4, 5]);

} else {
  const { role, port } = workerData;

  if (role === 'A') {
    // 메인에서 숫자 배열을 받아 각 원소를 제곱한 뒤 워커 B로 직접 전달
    parentPort.on('message', (numbers) => {
      const squared = numbers.map((n) => n * n);
      console.log(`[워커 A] 제곱 완료: [${squared}]`);
      port.postMessage(squared); // 메인 스레드를 거치지 않고 워커 B로 직접 전달
    });
  } else {
    // 워커 A에서 직접 데이터를 받아 합산 후 메인으로 보고
    port.on('message', (squared) => {
      const sum = squared.reduce((a, b) => a + b, 0);
      console.log(`[워커 B] 합산 완료: ${sum}`);
      parentPort.postMessage(sum);
    });
  }
}
