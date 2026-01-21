/**
 * 예제 3.14 풀링 여부 확인
 * 실행: node examples/part3/3-2/3-2-14-pooling.js
 */

// 풀에서 할당 (8KB 미만)
const pooled1 = Buffer.allocUnsafe(100);
const pooled2 = Buffer.allocUnsafe(200);

// 같은 ArrayBuffer를 공유하는지 확인
console.log('pooled1.buffer === pooled2.buffer:', pooled1.buffer === pooled2.buffer);
// true (같은 풀 사용)

// 풀을 사용하지 않는 할당
const notPooled = Buffer.allocUnsafeSlow(100);
console.log('notPooled.buffer === pooled1.buffer:', notPooled.buffer === pooled1.buffer);
// false (별도 ArrayBuffer)

console.log('\n풀 크기:', Buffer.poolSize, '바이트');
