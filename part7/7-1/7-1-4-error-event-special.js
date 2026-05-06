/**
 * 'error' 이벤트의 특별한 지위
 * 실행: node examples/part7/7-1/7-1-4-error-event-special.js
 */
import { EventEmitter } from 'node:events';

// 1. 일반 이벤트는 리스너가 없어도 아무 일도 일어나지 않는다
const emitter = new EventEmitter();
const result = emitter.emit('data', 'hello');
console.log(`리스너 없는 일반 이벤트 emit 반환값: ${result}`);  // false

// 2. 'error' 이벤트에 리스너가 있으면 정상 처리된다
emitter.on('error', (err) => {
  console.log(`에러 리스너에서 처리: ${err.message}`);
});
emitter.emit('error', new Error('처리된 에러'));

// 3. Error 인스턴스가 아닌 값을 emit하면 ERR_UNHANDLED_ERROR로 감싸진다
const emitter2 = new EventEmitter();
try {
  emitter2.emit('error', 'just a string');
} catch (err) {
  console.log(`에러 타입: ${err.code}`);         // ERR_UNHANDLED_ERROR
  console.log(`원본 값: ${err.context}`);          // just a string
}
