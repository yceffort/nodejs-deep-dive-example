/**
 * SHA-256과 scrypt의 해싱 속도 비교
 *
 * 실행: node examples/part5/5-4/5-4-1-hash-speed-comparison.js
 */
import crypto from 'node:crypto';

// SHA-256: 범용 해시
const sha256Start = performance.now();
for (let i = 0; i < 100_000; i++) {
  crypto.createHash('sha256').update('password123').digest('hex');
}
const sha256Time = performance.now() - sha256Start;
console.log(`SHA-256 × 100,000: ${sha256Time.toFixed(1)}ms`);
console.log(`SHA-256 1회 평균: ${(sha256Time / 100_000).toFixed(4)}ms`);

// scrypt: 비밀번호 해싱 (N=16384, r=8, p=1)
const salt = crypto.randomBytes(16);
const scryptStart = performance.now();
crypto.scryptSync('password123', salt, 64);
const scryptTime = performance.now() - scryptStart;
console.log(`scrypt 1회: ${scryptTime.toFixed(1)}ms`);
console.log(`속도 차이: 약 ${Math.round(scryptTime / (sha256Time / 100_000)).toLocaleString()}배`);
