/**
 * --frozen-intrinsics 플래그의 효과 시연
 *
 * 실행:
 *   node examples/part5/5-3/5-3-12-frozen-intrinsics.js
 *   node --frozen-intrinsics examples/part5/5-3/5-3-12-frozen-intrinsics.js
 */

'use strict';

console.log('Object.prototype frozen:', Object.isFrozen(Object.prototype));

// 프로토타입 오염 시도
try {
  Object.prototype.polluted = true;
  // --frozen-intrinsics 없이 실행하면 여기에 도달한다
  console.log('오염 성공:', {}.polluted); // true
  delete Object.prototype.polluted;
} catch (e) {
  // --frozen-intrinsics와 strict 모드에서는 TypeError가 발생한다
  console.log('오염 차단:', e.message);
}

// 일반 객체의 속성 추가는 영향을 받지 않는다
const obj = {};
obj.name = 'test';
console.log('일반 객체 속성:', obj.name); // "test" — 정상 동작
