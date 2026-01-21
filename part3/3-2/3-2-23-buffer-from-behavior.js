/**
 * 예제 3.23 Buffer.from()의 복사/공유 동작
 * 실행: node examples/part3/3-2/3-2-23-buffer-from-behavior.js
 */

// Buffer.from(TypedArray)는 복사본 생성
const arr = new Uint8Array([1, 2, 3, 4]);
const buf = Buffer.from(arr);

arr[0] = 99;
console.log('TypedArray 전달 - arr[0] 변경 후 buf[0]:', buf[0]); // 1 (복사본이므로 변경 안 됨)

// 반면 Buffer.from(ArrayBuffer)는 메모리 공유!
const ab = new ArrayBuffer(8);
const view = new Uint8Array(ab);
view[0] = 42;

const buf2 = Buffer.from(ab);
view[0] = 99;
console.log('ArrayBuffer 전달 - view[0] 변경 후 buf2[0]:', buf2[0]); // 99 (같은 메모리)
