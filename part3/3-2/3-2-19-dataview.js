/**
 * 예제 3.19 DataView로 혼합 타입 데이터 처리
 * 실행: node examples/part3/3-2/3-2-19-dataview.js
 */

// 가상의 바이너리 프로토콜 헤더
// 오프셋 0: 매직 넘버 (uint32)
// 오프셋 4: 버전 (uint8)
// 오프셋 5: 플래그 (uint8)
// 오프셋 6: 페이로드 길이 (uint16)
// 오프셋 8: 타임스탬프 (float64)

const buffer = new ArrayBuffer(16);
const view = new DataView(buffer);

// 데이터 쓰기
view.setUint32(0, 0x4E4F4445, false);  // 'NODE' (빅 엔디안)
view.setUint8(4, 1);                    // 버전 1
view.setUint8(5, 0b00000011);           // 플래그
view.setUint16(6, 1024, false);         // 페이로드 길이 (빅 엔디안)
view.setFloat64(8, Date.now(), false);  // 타임스탬프

// 데이터 읽기
console.log('매직:', view.getUint32(0, false).toString(16)); // 4e4f4445
console.log('버전:', view.getUint8(4));                       // 1
console.log('플래그:', view.getUint8(5).toString(2).padStart(8, '0')); // 00000011
console.log('길이:', view.getUint16(6, false));               // 1024
console.log('타임스탬프:', view.getFloat64(8, false));
