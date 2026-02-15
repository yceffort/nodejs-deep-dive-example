/**
 * Object.create(null)과 Map을 사용한 프로토타입 오염 방지 시연
 *
 * 실행: node examples/part5/5-3/5-3-9-safe-object-map.js
 */

// 일반 객체: 프로토타입 오염에 취약하다
Object.prototype.isAdmin = true;

const regularObj = {};
console.log(regularObj.isAdmin); // true — 오염된 값을 상속받는다

// Object.create(null): 프로토타입이 null이므로 오염의 영향을 받지 않는다
const nullProto = Object.create(null);
console.log(nullProto.isAdmin); // undefined — 프로토타입 체인이 없다

// __proto__에 값을 쓰면 단순 자체 속성이 된다
nullProto.__proto__ = { injected: true };
console.log(Object.getPrototypeOf(nullProto)); // null — 프로토타입은 변경되지 않았다
console.log(nullProto.__proto__);              // { injected: true } — 자체 데이터 속성이다

// 단, hasOwnProperty 같은 Object.prototype 메서드가 없다
try {
  nullProto.hasOwnProperty('__proto__');
} catch (e) {
  console.log(e.message); // "nullProto.hasOwnProperty is not a function"
}
// Object.hasOwn()을 대신 사용한다
console.log(Object.hasOwn(nullProto, '__proto__')); // true

// Map: 프로토타입 체인과 완전히 분리된 저장소
const safeMap = new Map();
safeMap.set('__proto__', 'harmless');
safeMap.set('constructor', 'also harmless');

console.log(safeMap.get('__proto__'));   // "harmless" — 프로토타입에 영향 없음
console.log(safeMap.get('constructor')); // "also harmless"
console.log(safeMap.get('isAdmin'));     // undefined — 오염된 값을 상속하지 않음
console.log({}.isAdmin);                // true — 일반 객체는 여전히 오염된 상태

// 정리
delete Object.prototype.isAdmin;
