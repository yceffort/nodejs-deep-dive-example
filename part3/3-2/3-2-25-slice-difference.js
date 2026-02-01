/**
 * 예제 3.25 Buffer.slice()와 Uint8Array.slice()의 동작 차이
 * 실행: node examples/part3/3-2/3-2-25-slice-difference.js
 */

// Uint8Array.slice()는 복사본
const arr = new Uint8Array([1, 2, 3, 4, 5]);
const arrSliced = arr.slice(1, 4);
arrSliced[0] = 99;
console.log(arr[1]); // 2 (원본 유지)

// Buffer.slice()는 뷰 (메모리 공유)
const buf = Buffer.from([1, 2, 3, 4, 5]);
const bufSliced = buf.slice(1, 4);
bufSliced[0] = 99;
console.log(buf[1]); // 99 (원본 변경됨!)
