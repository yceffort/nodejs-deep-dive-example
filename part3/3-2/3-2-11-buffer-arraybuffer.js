/**
 * 예제 3.11 Buffer와 ArrayBuffer의 관계
 * 실행: node examples/part3/3-2/3-2-11-buffer-arraybuffer.js
 */

const buf = Buffer.alloc(16);

// Buffer는 Uint8Array의 서브클래스
console.log('buf instanceof Uint8Array:', buf instanceof Uint8Array); // true

// 내부 ArrayBuffer에 접근 가능
console.log('buf.buffer instanceof ArrayBuffer:', buf.buffer instanceof ArrayBuffer); // true
console.log('buf.buffer.byteLength:', buf.buffer.byteLength); // 16
