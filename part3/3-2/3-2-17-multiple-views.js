/**
 * 예제 3.17 같은 ArrayBuffer를 여러 뷰로 해석
 * 실행: node examples/part3/3-2/3-2-17-multiple-views.js
 */

const buffer = new ArrayBuffer(16);

// 같은 메모리를 다른 방식으로 해석
const uint8View = new Uint8Array(buffer);    // 16개의 8비트 정수
const uint32View = new Uint32Array(buffer);  // 4개의 32비트 정수
const float32View = new Float32Array(buffer); // 4개의 32비트 부동소수점

// 하나의 뷰로 쓰면 다른 뷰에서도 변경이 보인다
uint8View[0] = 0x00;
uint8View[1] = 0x00;
uint8View[2] = 0x00;
uint8View[3] = 0x3F;

console.log('uint8View 처음 4바이트:', [...uint8View.slice(0, 4)].map(b => '0x' + b.toString(16)));
console.log('float32View[0]:', float32View[0]); // 0.5 (IEEE 754 부동소수점 표현)
