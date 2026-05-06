/**
 * 예제 7.1.17, 7.1.18: AbortController와 AbortSignal의 기본 구조
 * 실행: node examples/part7/7-1/7-1-10-abort-controller-basic.js
 */

// 예제 7.1.17: AbortController와 AbortSignal의 기본 구조
const controller = new AbortController();
const signal = controller.signal;

console.log(signal.aborted);  // false: 아직 취소되지 않았다

signal.addEventListener('abort', () => {
  console.log('취소됨!');
  console.log(`reason.name: ${signal.reason.name}`);
});

controller.abort();

console.log(signal.aborted);  // true: 취소되었다

console.log('---');

// 예제 7.1.18: 커스텀 취소 사유와 throwIfAborted()
const controller2 = new AbortController();
controller2.abort(new Error('사용자가 요청을 취소했다'));

console.log(controller2.signal.reason.message);  // 사용자가 요청을 취소했다

try {
  controller2.signal.throwIfAborted();
} catch (err) {
  console.log(`throwIfAborted: ${err.message}`);  // 사용자가 요청을 취소했다
}
