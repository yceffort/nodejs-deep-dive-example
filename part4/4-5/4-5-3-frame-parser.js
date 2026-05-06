/**
 * 예제 4.5.3 WebSocket 프레임 파싱
 * 실행: node examples/part4/4-5/4-5-3-frame-parser.js
 */

function ensureAvailable(buffer, offset, byteLength) {
  if (buffer.length < offset + byteLength) {
    throw new Error('불완전한 WebSocket 프레임')
  }
}

function parseFrame(buffer, { expectMasked = false } = {}) {
  let offset = 0

  ensureAvailable(buffer, offset, 2)

  // 바이트 1: FIN + Opcode
  const firstByte = buffer[offset++]
  const fin = (firstByte & 0x80) !== 0
  const opcode = firstByte & 0x0f

  // 바이트 2: MASK + Payload Length
  const secondByte = buffer[offset++]
  const masked = (secondByte & 0x80) !== 0
  let payloadLength = secondByte & 0x7f

  // 확장 길이 처리
  if (payloadLength === 126) {
    ensureAvailable(buffer, offset, 2)
    payloadLength = buffer.readUInt16BE(offset)
    offset += 2
  } else if (payloadLength === 127) {
    ensureAvailable(buffer, offset, 8)
    const bigLength = buffer.readBigUInt64BE(offset)
    if (bigLength > BigInt(Number.MAX_SAFE_INTEGER)) {
      throw new Error('처리할 수 없는 큰 페이로드')
    }
    payloadLength = Number(bigLength)
    offset += 8
  }

  if (expectMasked && !masked) {
    throw new Error('클라이언트 프레임은 반드시 마스킹되어야 한다')
  }

  // 마스킹 키 (클라이언트→서버 프레임에만 존재)
  let maskingKey = null
  if (masked) {
    ensureAvailable(buffer, offset, 4)
    maskingKey = buffer.subarray(offset, offset + 4)
    offset += 4
  }

  ensureAvailable(buffer, offset, payloadLength)

  // 페이로드 추출 및 디마스킹
  let payload = buffer.subarray(offset, offset + payloadLength)
  if (masked) {
    payload = Buffer.from(payload) // 원본 변경 방지를 위해 복사
    for (let i = 0; i < payload.length; i++) {
      payload[i] ^= maskingKey[i % 4]
    }
  }

  return { fin, opcode, masked, payloadLength, payload }
}

// 테스트: 마스킹되지 않은 텍스트 프레임 생성 및 파싱
const testPayload = Buffer.from('Hello')
const frame = Buffer.alloc(2 + testPayload.length)
frame[0] = 0x81 // FIN=1, Opcode=0x1 (Text)
frame[1] = testPayload.length // MASK=0, Length=5
testPayload.copy(frame, 2)

const parsed = parseFrame(frame)
console.log(`FIN: ${parsed.fin}, Opcode: ${parsed.opcode}`)
console.log(`페이로드: "${parsed.payload.toString('utf8')}"`)
// 출력: FIN: true, Opcode: 1
// 출력: 페이로드: "Hello"
