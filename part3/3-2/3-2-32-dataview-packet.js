/**
 * 예제 3.32 DataView로 혼합 타입 패킷 파싱
 * 실행: node examples/part3/3-2/3-2-32-dataview-packet.js
 */

/*** 가상의 게임 서버 프로토콜:
 * [1바이트 타입][4바이트 X좌표(float)][4바이트 Y좌표(float)][8바이트 타임스탬프(double)]
 */
function parseGamePacket(buffer) {
  const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);

  const type = view.getUint8(0);
  const x = view.getFloat32(1, false);     // 빅 엔디안
  const y = view.getFloat32(5, false);     // 빅 엔디안
  const timestamp = view.getFloat64(9, false); // 빅 엔디안

  return { type, x, y, timestamp };
}

// 테스트
const packet = Buffer.alloc(17);
const view = new DataView(packet.buffer);
view.setUint8(0, 1);                    // type: MOVE
view.setFloat32(1, 123.45, false);      // x
view.setFloat32(5, 678.90, false);      // y
view.setFloat64(9, Date.now(), false);  // timestamp

console.log(parseGamePacket(packet));
