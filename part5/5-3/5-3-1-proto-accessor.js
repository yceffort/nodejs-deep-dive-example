/**
 * __proto__가 접근자 속성임을 확인
 *
 * 실행: node examples/part5/5-3/5-3-1-proto-accessor.js
 */

// __proto__는 Object.prototype에 정의된 접근자 속성이다
const descriptor = Object.getOwnPropertyDescriptor(Object.prototype, '__proto__');

console.log(typeof descriptor.get);   // "function"
console.log(typeof descriptor.set);   // "function"
console.log('value' in descriptor);   // false — 데이터 속성이 아니다

// Object.create(null)로 만든 객체에는 __proto__ 접근자가 없다
const nullProto = Object.create(null);
nullProto.__proto__ = { test: true };
console.log(Object.getPrototypeOf(nullProto));      // null — 프로토타입 변경 안 됨
console.log(Object.hasOwn(nullProto, '__proto__'));  // true — 일반 속성으로 생성됨
