/**
 * 예제 3.32 DataView로 혼합 타입 패킷 파싱
 * 실행: node examples/part3/3-2/3-2-32-dataview-packet.js
 */

/**
 * 가상의 게임 서버 프로토콜:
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

function createGamePacket(type, x, y, timestamp) {
  const packet = Buffer.alloc(17);
  const view = new DataView(packet.buffer, packet.byteOffset, packet.byteLength);

  view.setUint8(0, type);
  view.setFloat32(1, x, false);      // 빅 엔디안
  view.setFloat32(5, y, false);      // 빅 엔디안
  view.setFloat64(9, timestamp, false);  // 빅 엔디안

  return packet;
}

// 테스트
const PACKET_TYPE = {
  MOVE: 1,
  ATTACK: 2,
  CHAT: 3
};

const timestamp = Date.now();
const packet = createGamePacket(PACKET_TYPE.MOVE, 123.45, 678.90, timestamp);

console.log('생성된 패킷:', packet);
console.log('패킷 크기:', packet.length, 'bytes');

const parsed = parseGamePacket(packet);
console.log('\n파싱 결과:');
console.log('  type:', parsed.type, `(${parsed.type === 1 ? 'MOVE' : 'OTHER'})`);
console.log('  x:', parsed.x.toFixed(2));
console.log('  y:', parsed.y.toFixed(2));
console.log('  timestamp:', new Date(parsed.timestamp).toISOString());
