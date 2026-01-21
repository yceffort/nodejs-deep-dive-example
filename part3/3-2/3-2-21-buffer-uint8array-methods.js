/**
 * 예제 3.21 Buffer는 Uint8Array 메서드를 모두 사용할 수 있다
 * 실행: node examples/part3/3-2/3-2-21-buffer-uint8array-methods.js
 */

const buf = Buffer.from([1, 2, 3, 4, 5]);

// Uint8Array의 메서드 사용 가능
console.log('buf.length:', buf.length);        // 5
console.log('buf[0]:', buf[0]);                // 1
console.log('buf.slice(1, 3):', buf.slice(1, 3));   // <Buffer 02 03>
console.log('buf.map(x => x * 2):', buf.map(x => x * 2)); // <Buffer 02 04 06 08 0a>

// Buffer 전용 메서드
console.log("buf.toString('hex'):", buf.toString('hex')); // '0102030405'
console.log('buf.readUInt16BE(0):', buf.readUInt16BE(0)); // 258 (0x0102)
