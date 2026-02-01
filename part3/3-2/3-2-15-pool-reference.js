/**
 * 예제 3.15 풀 참조를 끊는 방법
 * 실행: node examples/part3/3-2/3-2-15-pool-reference.js
 */

function getSmallDataSafe() {
  const bigBuffer = Buffer.allocUnsafe(100);
  const slice = bigBuffer.subarray(0, 10);
  // Uint8Array로 독립적인 복사본 생성
  const independent = new Uint8Array(slice.length);
  independent.set(slice);
  return independent;
}

const copied = getSmallDataSafe();
console.log(copied.buffer.byteLength); // 10 (독립적인 ArrayBuffer)
