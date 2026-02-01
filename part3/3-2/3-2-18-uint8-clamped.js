/**
 * 예제 3.18 Uint8Array와 Uint8ClampedArray의 차이
 * 실행: node examples/part3/3-2/3-2-18-uint8-clamped.js
 */

const regular = new Uint8Array(1);
const clamped = new Uint8ClampedArray(1);

regular[0] = 300;  // 오버플로우: 300 % 256 = 44
clamped[0] = 300;  // 클램핑: 255 (최댓값)

regular[0] = -10;  // 언더플로우: 256 - 10 = 246
clamped[0] = -10;  // 클램핑: 0 (최솟값)

console.log(regular[0], clamped[0]); // 246, 0
