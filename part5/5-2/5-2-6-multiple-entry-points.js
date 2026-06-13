/**
 * 호스트에서 생성한 모든 객체가 탈출 경로가 된다
 *
 * 실행: node examples/part5/5-2/5-2-6-multiple-entry-points.js
 */
import vm from 'node:vm';

const sandbox = Object.create(null);

// 어떤 타입이든 호스트에서 생성한 값은 호스트의 Function으로 연결된다
sandbox.callback = (msg) => console.log(msg); // 함수
sandbox.items = [1, 2, 3];                    // 배열
sandbox.pattern = /test/;                     // 정규식
sandbox.promise = Promise.resolve(42);         // Promise

const context = vm.createContext(sandbox);

const escape = (expr) =>
  vm.runInContext(`${expr}.constructor('return process')().version`, context);

console.log('함수 경유:', escape('callback'));             // v24.16.0
console.log('배열 경유:', escape('items.constructor'));     // v24.16.0
console.log('정규식 경유:', escape('pattern.constructor')); // v24.16.0
console.log('Promise 경유:', escape('promise.constructor')); // v24.16.0
