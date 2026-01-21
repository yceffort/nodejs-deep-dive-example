/**
 * 예제 3.20 TypedArray와 DataView의 엔디안 차이
 * 실행: node examples/part3/3-2/3-2-20-endianness.js
 */

const buffer = new ArrayBuffer(4);

// TypedArray: 시스템 엔디안 사용 (x86/ARM에서 리틀 엔디안)
const uint32 = new Uint32Array(buffer);
uint32[0] = 0x12345678;

const bytes = new Uint8Array(buffer);
console.log('TypedArray (시스템 엔디안):');
console.log([...bytes].map(b => b.toString(16).padStart(2, '0')));
// ['78', '56', '34', '12'] (리틀 엔디안)

// DataView: 엔디안 명시 가능
const view = new DataView(buffer);
view.setUint32(0, 0x12345678, false); // false = 빅 엔디안
console.log('\nDataView (빅 엔디안):');
console.log([...bytes].map(b => b.toString(16).padStart(2, '0')));
// ['12', '34', '56', '78'] (빅 엔디안)

view.setUint32(0, 0x12345678, true); // true = 리틀 엔디안
console.log('\nDataView (리틀 엔디안):');
console.log([...bytes].map(b => b.toString(16).padStart(2, '0')));
// ['78', '56', '34', '12'] (리틀 엔디안)
