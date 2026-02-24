/**
 * 디코딩과 정규화 순서에 따른 경로 순회 방어 차이를 보여주는 예제
 *
 * 실행: node examples/part5/5-5/5-5-7-decode-order.js
 */
import path from 'node:path';

const BASE = '/app/public';
const reqUrl = '/images/%2e%2e/%2e%2e/%2e%2e/etc/passwd';

// 잘못된 순서 1: 정규화 → 디코딩
// path.join이 먼저 실행되지만 %2e%2e를 해석하지 못한다
const wrong1 = path.join(BASE, reqUrl);
console.log('[정규화→디코딩]');
console.log('  join 결과:', wrong1);
console.log('  디코딩 후:', decodeURIComponent(wrong1));
// /app/public/images/../../../etc/passwd — 순회 경로가 살아 있다

// 잘못된 순서 2: 디코딩 → 정규화 (검증 없이)
const decoded = decodeURIComponent(reqUrl);
const wrong2 = path.join(BASE, decoded);
console.log('\n[디코딩→정규화 (검증 없이)]');
console.log('  디코딩:', decoded);
console.log('  join 결과:', wrong2);
// /etc/passwd — 기준 디렉토리를 벗어났다

// 올바른 순서: 디코딩 → 정규화 → 검증
const correct = decodeURIComponent(reqUrl);
const resolved = path.resolve(BASE, correct);
const isWithinBase = resolved.startsWith(BASE + path.sep) || resolved === BASE;
console.log('\n[디코딩→정규화→검증]');
console.log('  최종 경로:', resolved);
console.log('  기준 디렉토리 내부:', isWithinBase);
// false — 접근 차단
