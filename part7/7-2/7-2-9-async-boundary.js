/**
 * 예제 7.2.9 async 함수와 비동기 리스너의 에러 경로
 *
 * async 함수 안의 throw와 EventEmitter의 비동기 리스너 안의
 * throw가 uncaughtException이 아닌 unhandledRejection으로
 * 도달하는 것을 보여준다.
 *
 * 실행: node examples/part7/7-2/7-2-9-async-boundary.js
 */
import { EventEmitter } from 'node:events';

process.on('uncaughtException', (err, origin) => {
  console.error(`[uncaughtException] origin=${origin}, message=${err.message}`);
});

process.on('unhandledRejection', (reason) => {
  console.error(`[unhandledRejection] ${reason.message}`);
});

// 경우 1: async 함수의 throw가 unhandledRejection으로 도달
async function fetchData() {
  throw new Error('async 함수 에러');
}
fetchData(); // .catch() 없이 호출

// 경우 2: EventEmitter의 비동기 리스너에서 throw
const emitter = new EventEmitter();
emitter.on('data', async () => {
  throw new Error('비동기 리스너 에러');
});

setTimeout(() => emitter.emit('data'), 200);
