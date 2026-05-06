/**
 * 예제 6.1.7 Transferable: 소유권 이전과 detach
 *
 * 실행: node examples/part6/6-1/6-1-7-transferable.js
 *
 * ArrayBuffer를 transfer하면 메인 스레드의 버퍼가 detach(byteLength=0)된다.
 * 소유권이 워커로 완전히 이전되므로 복사 없이 대용량 데이터를 전달할 수 있다.
 */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

if (isMainThread) {
  const buffer = new ArrayBuffer(16);
  const view = new Uint8Array(buffer);
  view[0] = 42;

  console.log(`전송 전: byteLength=${buffer.byteLength}, view[0]=${view[0]}`);
  // → 전송 전: byteLength=16, view[0]=42

  // buffer를 transfer list에 포함하여 소유권을 워커에게 이전한다.
  const worker = new Worker(fileURLToPath(import.meta.url));
  worker.postMessage({ buffer }, [buffer]);

  // postMessage 호출 직후 buffer는 detach된다.
  console.log(`전송 후: byteLength=${buffer.byteLength}`);
  // → 전송 후: byteLength=0

  worker.on('message', ({ buffer: returned }) => {
    const returnedView = new Uint8Array(returned);
    console.log(`워커가 수정한 값: ${returnedView[0]}`);
    // → 워커가 수정한 값: 100
    worker.terminate();
  });
} else {
  parentPort.on('message', ({ buffer }) => {
    const view = new Uint8Array(buffer);
    view[0] = 100;
    // 워커에서 다시 transfer하여 메인으로 반환한다.
    parentPort.postMessage({ buffer }, [buffer]);
  });
}
