/**
 * 예제 3.12 alloc()과 allocUnsafe()의 차이
 * 실행: node examples/part3/3-2/3-2-12-alloc-vs-allocunsafe.js
 */

// 안전한 방식: 0으로 초기화됨
const safe = Buffer.alloc(8);
console.log('Buffer.alloc(8):', safe);
// <Buffer 00 00 00 00 00 00 00 00>

// 위험한 방식: 초기화되지 않음
const unsafe = Buffer.allocUnsafe(8);
console.log('Buffer.allocUnsafe(8):', unsafe);
// <Buffer 8f 3a 01 00 00 00 00 00> (이전 메모리 내용)
