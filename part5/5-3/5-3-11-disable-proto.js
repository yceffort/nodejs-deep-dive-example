/**
 * --disable-proto 플래그의 효과와 한계 시연
 *
 * 실행:
 *   node examples/part5/5-3/5-3-11-disable-proto.js
 *   node --disable-proto=delete examples/part5/5-3/5-3-11-disable-proto.js
 *   node --disable-proto=throw examples/part5/5-3/5-3-11-disable-proto.js
 */

// __proto__ 접근자 존재 여부 확인
const desc = Object.getOwnPropertyDescriptor(Object.prototype, '__proto__');

if (!desc) {
  console.log('[--disable-proto=delete] __proto__ 접근자가 제거되었다');
} else if (desc.get) {
  console.log('[기본 모드] __proto__ 접근자가 존재한다');
}

// __proto__를 통한 오염 시도
try {
  const obj = {};
  obj.__proto__.polluted = true;
  console.log('__proto__ 오염:', {}.polluted); // 기본 모드에서만 true
  delete Object.prototype.polluted;
} catch (e) {
  // delete 모드: obj.__proto__가 undefined이므로 TypeError
  // throw 모드: __proto__ 접근 자체에서 에러 발생
  console.log('__proto__ 오염 차단:', e.message);
}

// constructor.prototype 경로는 --disable-proto와 무관하게 동작한다
const obj2 = {};
obj2.constructor.prototype.bypassTest = true;
console.log('constructor.prototype 오염:', {}.bypassTest); // 항상 true
delete Object.prototype.bypassTest;
