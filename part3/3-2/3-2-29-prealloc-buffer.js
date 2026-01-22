/**
 * 예제 3.29 미리 할당된 버퍼에 조각 복사
 * 실행: node examples/part3/3-2/3-2-29-prealloc-buffer.js
 */

// Content-Length를 알고 있는 HTTP 응답 처리
function collectWithPrealloc(totalSize) {
  const result = Buffer.allocUnsafe(totalSize);
  let offset = 0;

  return {
    push(chunk) {
      chunk.copy(result, offset);
      offset += chunk.length;
    },
    getResult() {
      return result;
    }
  };
}

// 테스트
const collector = collectWithPrealloc(100);

// 시뮬레이션: 청크 단위로 데이터 수신
collector.push(Buffer.from('Hello, '));     // 7 bytes
collector.push(Buffer.from('World! '));     // 7 bytes
collector.push(Buffer.from('This is a test message.')); // 23 bytes

const result = collector.getResult();
console.log('수집된 데이터:', result.subarray(0, 37).toString());
console.log('전체 버퍼 크기:', result.length);
