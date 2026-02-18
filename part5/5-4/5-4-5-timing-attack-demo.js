/**
 * 타이밍 공격 데모: 바이트 단위 비교 vs timingSafeEqual
 *
 * 실행: node examples/part5/5-4/5-4-5-timing-attack-demo.js
 */
import crypto from 'node:crypto';

// 안전하지 않은 비교: 첫 불일치에서 즉시 반환
function unsafeCompare(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

const secret = crypto.randomBytes(32);

// 케이스 1: 첫 바이트부터 불일치
const wrong1 = Buffer.alloc(32, 0xff);

// 케이스 2: 마지막 바이트만 불일치
const wrong2 = Buffer.from(secret);
wrong2[31] ^= 0x01;

const ITERATIONS = 10_000_000;

// unsafeCompare 벤치마크
let start = performance.now();
for (let i = 0; i < ITERATIONS; i++) unsafeCompare(secret, wrong1);
const earlyExit = performance.now() - start;

start = performance.now();
for (let i = 0; i < ITERATIONS; i++) unsafeCompare(secret, wrong2);
const lateExit = performance.now() - start;

console.log('=== unsafeCompare ===');
console.log(`첫 바이트 불일치: ${earlyExit.toFixed(1)}ms`);
console.log(`마지막 바이트 불일치: ${lateExit.toFixed(1)}ms`);
console.log(`비율: ${(lateExit / earlyExit).toFixed(1)}배`);

// timingSafeEqual 벤치마크
start = performance.now();
for (let i = 0; i < ITERATIONS; i++) crypto.timingSafeEqual(secret, wrong1);
const safe1 = performance.now() - start;

start = performance.now();
for (let i = 0; i < ITERATIONS; i++) crypto.timingSafeEqual(secret, wrong2);
const safe2 = performance.now() - start;

console.log('\n=== timingSafeEqual ===');
console.log(`첫 바이트 불일치: ${safe1.toFixed(1)}ms`);
console.log(`마지막 바이트 불일치: ${safe2.toFixed(1)}ms`);
console.log(`비율: ${(safe2 / safe1).toFixed(2)}배`);
