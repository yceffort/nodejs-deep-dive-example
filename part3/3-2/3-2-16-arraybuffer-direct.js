/**
 * 예제 3.16 ArrayBuffer는 직접 조작할 수 없다
 * 실행: node examples/part3/3-2/3-2-16-arraybuffer-direct.js
 */

const buffer = new ArrayBuffer(16); // 16바이트 할당

// ArrayBuffer의 내용에 직접 접근 불가
console.log('buffer.byteLength:', buffer.byteLength); // 16 (크기만 확인 가능)

// 뷰를 통해서만 데이터 접근 가능
const view = new Uint8Array(buffer);
view[0] = 42;
console.log('Uint8Array를 통해 view[0]:', view[0]); // 42
