/**
 * __proto__를 통한 기본적인 프로토타입 오염 시연
 *
 * 실행: node examples/part5/5-3/5-3-2-proto-pollution-basic.js
 */

// 오염 전
const before = {};
console.log(before.isAdmin); // undefined

// Object.prototype에 속성을 주입한다
const obj = {};
obj.__proto__.isAdmin = true;

// 오염 후: 이후 생성되는 모든 객체가 isAdmin을 상속한다
const after = {};
console.log(after.isAdmin); // true
console.log({}.isAdmin);    // true

// 기존 객체도 영향을 받는다
console.log(before.isAdmin); // true

// 정리
delete Object.prototype.isAdmin;
