/**
 * 예제 3.22 메모리를 공유하는 변환
 * 실행: node examples/part3/3-2/3-2-22-shared-memory.js
 */

// Buffer에서 TypedArray 뷰 생성
const buf = Buffer.from([1, 2, 3, 4, 5, 6, 7, 8]);
const uint16 = new Uint16Array(buf.buffer, buf.byteOffset, buf.length / 2);

// 같은 메모리를 공유
buf[0] = 0xFF;
console.log('buf[0] 변경 후 uint16[0]:', uint16[0]); // 값이 변경됨 (시스템 엔디안에 따라 다름)

// TypedArray에서 Buffer 뷰 생성
const arr = new Uint8Array([10, 20, 30, 40]);
const bufView = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength);

arr[0] = 99;
console.log('arr[0] 변경 후 bufView[0]:', bufView[0]); // 99 (같은 메모리)
