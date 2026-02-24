/**
 * Node.js의 null byte injection 방어를 보여주는 예제
 *
 * 실행: node examples/part5/5-5/5-5-9-null-byte-protection.js
 */
import fs from 'node:fs';
import path from 'node:path';

// 1) null byte가 포함된 경로 — Node.js가 차단한다
const maliciousPath = '/etc/passwd\0.png';

console.log('[null byte injection 시도]');
console.log('JavaScript가 보는 확장자:', path.extname(maliciousPath));
// .png — JavaScript는 null byte를 무시하고 전체 문자열을 본다

try {
  fs.readFileSync(maliciousPath);
} catch (err) {
  console.log('에러 코드:', err.code);
  // ERR_INVALID_ARG_VALUE
  console.log('에러 메시지:', err.message.split('\n')[0]);
}

// 2) URL에서 들어오는 null byte (%00)
const reqUrl = '/images/logo.png%00.html';
const decoded = decodeURIComponent(reqUrl);

console.log('\n[URL 인코딩된 null byte]');
console.log('디코딩 결과 길이:', decoded.length);
console.log('null byte 포함:', decoded.includes('\0'));

try {
  fs.readFileSync(decoded);
} catch (err) {
  console.log('에러 코드:', err.code);
  // ERR_INVALID_ARG_VALUE
}
