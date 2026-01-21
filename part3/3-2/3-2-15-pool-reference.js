/**
 * 예제 3.15 풀 참조를 끊는 방법
 * 실행: node examples/part3/3-2/3-2-15-pool-reference.js
 */

function getSmallData() {
  const bigBuffer = Buffer.allocUnsafe(100); // 풀에서 할당
  // 앞쪽 10바이트만 필요하다고 가정
  return bigBuffer.subarray(0, 10);
}

const smallSlice = getSmallData();
// smallSlice는 10바이트만 사용하지만,
// 내부적으로 8KB 풀 전체에 대한 참조를 유지한다
console.log('subarray 사용 시 buffer.byteLength:', smallSlice.buffer.byteLength);
// 8192

function getSmallDataSafe() {
  const bigBuffer = Buffer.allocUnsafe(100);
  const slice = bigBuffer.subarray(0, 10);
  // Uint8Array로 독립적인 복사본 생성
  const independent = new Uint8Array(slice.length);
  independent.set(slice);
  return independent;
}

const copied = getSmallDataSafe();
console.log('Uint8Array 복사 시 buffer.byteLength:', copied.buffer.byteLength);
// 10 (독립적인 ArrayBuffer)
