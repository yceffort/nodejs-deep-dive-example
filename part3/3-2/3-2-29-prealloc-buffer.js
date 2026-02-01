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
