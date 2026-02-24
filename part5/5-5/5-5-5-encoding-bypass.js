/**
 * URL 인코딩을 통한 경로 순회 필터 우회를 보여주는 예제
 *
 * 실행: node examples/part5/5-5/5-5-5-encoding-bypass.js
 */
import path from 'node:path';

const BASE = '/app/public';

// 단순한 ../  필터
function naiveFilter(reqUrl) {
  if (reqUrl.includes('..')) {
    return null; // 차단
  }
  return path.join(BASE, reqUrl);
}

// 1) 평문 ../ — 필터에 걸린다
console.log('[평문]', naiveFilter('/../../../etc/passwd'));
// null

// 2) %2e%2e — 필터를 통과한다
const encoded = '/images/%2e%2e/%2e%2e/%2e%2e/etc/passwd';
console.log('[인코딩]', naiveFilter(encoded));
// /app/public/images/%2e%2e/%2e%2e/%2e%2e/etc/passwd

// path.join은 %2e%2e를 해석하지 않지만, 이후 디코딩하면?
const joined = naiveFilter(encoded);
console.log('[디코딩 후]', decodeURIComponent(joined));
// /app/public/images/../../../etc/passwd — 이 경로로 fs.readFile을 호출하면?

// 3) 이중 인코딩 — 1차 디코딩 후에도 필터를 통과
const doubleEncoded = '/images/%252e%252e/%252e%252e/etc/passwd';
console.log('\n[이중 인코딩]');
console.log('원본:', doubleEncoded);
console.log('1차 디코딩:', decodeURIComponent(doubleEncoded));
// /images/%2e%2e/%2e%2e/etc/passwd — ..이 아직 없다
console.log('2차 디코딩:', decodeURIComponent(decodeURIComponent(doubleEncoded)));
// /images/../../etc/passwd — 이제 ..이 나타난다
