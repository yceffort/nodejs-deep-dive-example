/**
 * 예제 7.2.1 세 가지 미처리 에러가 프로세스 이벤트로 도달하는 경로
 *
 * 동기 throw, EventEmitter 'error', Promise 거부가 각각 어떤
 * 프로세스 이벤트로 수렴하는지 보여준다.
 *
 * 실행: node examples/part7/7-2/7-2-1-error-endpoints.js
 */
import { EventEmitter } from 'node:events';

// 프로세스 레벨 리스너 등록
process.on('uncaughtException', (err, origin) => {
  console.error(`[uncaughtException] origin=${origin}, message=${err.message}`);
});

process.on('unhandledRejection', (reason) => {
  console.error(`[unhandledRejection] message=${reason.message}`);
});

// 경로 1: 동기 throw가 uncaughtException으로 도달
setTimeout(() => {
  throw new Error('동기 예외');
}, 100);

// 경로 2: EventEmitter 'error' (리스너 없음)가 내부 throw를 거쳐 uncaughtException으로 도달
setTimeout(() => {
  const emitter = new EventEmitter();
  emitter.emit('error', new Error('이벤트 에러'));
}, 200);

// 경로 3: Promise 거부 (.catch 없음)가 unhandledRejection으로 도달
setTimeout(() => {
  Promise.reject(new Error('Promise 거부'));
}, 300);
