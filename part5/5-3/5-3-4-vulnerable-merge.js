/**
 * 취약한 재귀 병합 함수를 통한 프로토타입 오염 시연
 *
 * 실행: node examples/part5/5-3/5-3-4-vulnerable-merge.js
 */

function merge(target, source) {
  for (const key of Object.keys(source)) {
    if (
      source[key] !== null && typeof source[key] === 'object' &&
      target[key] !== null && typeof target[key] === 'object'
    ) {
      merge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// JSON.parse는 __proto__를 자체 데이터 속성으로 만든다 (예제 5.3.3 참조)
const malicious = JSON.parse('{"__proto__": {"isAdmin": true}}');

const config = {};
merge(config, malicious);

// Object.prototype이 오염되었다
console.log({}.isAdmin);            // true
console.log(new Object().isAdmin);  // true

// 정리
delete Object.prototype.isAdmin;
