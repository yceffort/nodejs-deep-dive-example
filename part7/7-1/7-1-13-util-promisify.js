/**
 * 예제 7.1.25, 7.1.26: util.promisify로 콜백을 Promise로 변환
 * 실행: node examples/part7/7-1/7-1-13-util-promisify.js
 */
import { promisify } from 'node:util';
import fs from 'node:fs';
import dns from 'node:dns';

// 예제 7.1.25: 콜백의 err를 Promise 거부로 변환
const readFile = promisify(fs.readFile);

try {
  const data = await readFile('/no/such/file', 'utf8');
} catch (err) {
  console.log(`에러 코드: ${err.code}`);  // ENOENT
}

// 예제 7.1.26: 다중 인자 콜백을 객체로 변환
const lookup = promisify(dns.lookup);
const result = await lookup('localhost');
console.log(result);  // { address: '::1', family: 6 }
