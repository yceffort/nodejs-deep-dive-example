/**
 * path.join(), path.resolve(), path.normalize()의 동작 차이를 보여주는 예제
 *
 * 실행: node examples/part5/5-5/5-5-3-join-resolve-normalize.js
 */
import path from 'node:path';

const BASE = '/app/public';

// 1) 상대 경로 결합 — 세 함수 모두 동일한 결과
console.log('[상대 경로]');
console.log('join:     ', path.join(BASE, 'images', 'logo.png'));
// /app/public/images/logo.png
console.log('resolve:  ', path.resolve(BASE, 'images', 'logo.png'));
// /app/public/images/logo.png

// 2) .. 포함 — 세 함수 모두 동일하게 정규화
console.log('\n[.. 포함]');
console.log('join:     ', path.join(BASE, '../../../etc/passwd'));
// /etc/passwd
console.log('resolve:  ', path.resolve(BASE, '../../../etc/passwd'));
// /etc/passwd
console.log('normalize:', path.normalize('/app/public/../../../etc/passwd'));
// /etc/passwd

// 3) 두 번째 인자가 절대 경로 — join과 resolve의 핵심 차이
console.log('\n[두 번째 인자가 절대 경로]');
console.log('join:     ', path.join(BASE, '/etc/passwd'));
// /app/public/etc/passwd — join은 선행 /를 제거하고 상대 경로로 취급
console.log('resolve:  ', path.resolve(BASE, '/etc/passwd'));
// /etc/passwd — resolve는 절대 경로를 만나면 이전 인자를 버린다
