/**
 * bracket notation 파싱 과정에서의 프로토타입 오염 시연
 * qs 라이브러리의 파싱 방식을 단순화한 구현이다.
 *
 * 실행: node examples/part5/5-3/5-3-5-bracket-parsing.js
 */

function parseBrackets(queryString) {
  const result = {};
  for (const pair of queryString.split('&')) {
    const eqIdx = pair.indexOf('=');
    const rawKey = pair.slice(0, eqIdx);
    const value = decodeURIComponent(pair.slice(eqIdx + 1));
    const keys = rawKey.replace(/]/g, '').split('[');

    let current = result;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]] || typeof current[keys[i]] !== 'object') {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
  }
  return result;
}

// 정상적인 사용
console.log(parseBrackets('user[name]=alice&user[age]=30'));
// { user: { name: 'alice', age: '30' } }

// 공격 페이로드: __proto__[isAdmin]=true
parseBrackets('__proto__[isAdmin]=true');
console.log({}.isAdmin); // "true" — 파싱 과정에서 이미 오염 발생

// 정리
delete Object.prototype.isAdmin;
