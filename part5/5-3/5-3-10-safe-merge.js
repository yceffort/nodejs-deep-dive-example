/**
 * 위험한 키 필터링과 Object.hasOwn()을 사용한 안전한 병합 함수 시연
 *
 * 실행: node examples/part5/5-3/5-3-10-safe-merge.js
 */

const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function safeMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (DANGEROUS_KEYS.has(key)) continue;

    if (
      source[key] !== null && typeof source[key] === 'object' &&
      Object.hasOwn(target, key) &&
      target[key] !== null && typeof target[key] === 'object'
    ) {
      safeMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// 정상적인 병합은 그대로 동작한다
const config = { database: { port: 3306 } };
safeMerge(config, { database: { host: 'localhost' }, debug: false });
console.log(config);
// { database: { port: 3306, host: 'localhost' }, debug: false }

// __proto__ 공격 시도: 필터링되어 무시된다
const malicious = JSON.parse('{"__proto__": {"isAdmin": true}}');
safeMerge({}, malicious);
console.log({}.isAdmin); // undefined — 오염되지 않았다

// constructor.prototype 공격 시도: 역시 필터링된다
const malicious2 = JSON.parse('{"constructor": {"prototype": {"role": "admin"}}}');
safeMerge({}, malicious2);
console.log({}.role); // undefined — 오염되지 않았다
