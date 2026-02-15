/**
 * JSON.parse는 프로토타입을 오염시키지 않음을 확인
 *
 * 실행: node examples/part5/5-3/5-3-3-json-parse-safe.js
 */

const parsed = JSON.parse('{"__proto__": {"isAdmin": true}}');

// JSON.parse는 자체 데이터 속성을 생성한다
console.log(Object.hasOwn(parsed, '__proto__')); // true

const desc = Object.getOwnPropertyDescriptor(parsed, '__proto__');
console.log('value' in desc); // true — 접근자가 아닌 데이터 속성이다

// 프로토타입은 오염되지 않았다
console.log({}.isAdmin); // undefined
