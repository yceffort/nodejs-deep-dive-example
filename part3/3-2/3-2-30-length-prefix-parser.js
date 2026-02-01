/**
 * 예제 3.30 길이 접두사 기반 패킷 파서
 * 실행: node examples/part3/3-2/3-2-30-length-prefix-parser.js
 */

/*** 간단한 길이 접두사 프로토콜:
 * [4바이트 길이(빅 엔디안)] [페이로드]
 */
class LengthPrefixParser {
  constructor(onMessage) {
    this.onMessage = onMessage;
    this.buffer = Buffer.alloc(0);
    this.expectedLength = null;
  }

  push(chunk) {
    // 새 데이터를 버퍼에 추가
    this.buffer = Buffer.concat([this.buffer, chunk]);

    while (true) {
      // 아직 길이를 모르는 상태
      if (this.expectedLength === null) {
        if (this.buffer.length < 4) {
          break; // 길이 필드(4바이트)가 아직 안 왔음
        }
        this.expectedLength = this.buffer.readUInt32BE(0);
        this.buffer = this.buffer.subarray(4);
      }

      // 길이를 알고 있는 상태
      if (this.buffer.length < this.expectedLength) {
        break; // 페이로드가 아직 덜 왔음
      }

      // 완전한 메시지 수신
      const message = this.buffer.subarray(0, this.expectedLength);
      this.onMessage(message);

      // 남은 데이터로 버퍼 갱신
      this.buffer = this.buffer.subarray(this.expectedLength);
      this.expectedLength = null;
    }
  }
}
