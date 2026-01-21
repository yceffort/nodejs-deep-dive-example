/**
 * 예제 3.24 slice()와 subarray()는 모두 뷰를 반환
 * 실행: node examples/part3/3-2/3-2-24-slice-subarray.js
 */

const buf = Buffer.from([1, 2, 3, 4, 5]);

// slice()는 Buffer를 반환 (뷰, 메모리 공유)
const sliced = buf.slice(1, 4);
console.log('sliced instanceof Buffer:', sliced instanceof Buffer); // true
sliced[0] = 99;
console.log('sliced[0] 변경 후 buf[1]:', buf[1]); // 99 (원본도 변경)

// 원본 복원
buf[1] = 2;

// subarray()도 Buffer를 반환 (뷰, 메모리 공유)
const sub = buf.subarray(1, 4);
console.log('sub instanceof Buffer:', sub instanceof Buffer); // true
