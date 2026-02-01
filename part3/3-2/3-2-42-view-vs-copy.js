/**
 * 예제 3.42 뷰 vs 복사 선택
 * 실행: node examples/part3/3-2/3-2-42-view-vs-copy.js
 */

const fs = require('fs');

// 나쁜 예: 작은 뷰가 큰 버퍼를 붙잡음
function extractHeaderBad(filename) {
  const file = fs.readFileSync(filename); // 10MB 파일
  return file.subarray(0, 100); // 100바이트 뷰
  // 반환된 뷰가 살아있는 한 10MB 전체가 해제되지 않음
}

// 좋은 예: 필요한 부분만 복사
function extractHeaderGood(filename) {
  const file = fs.readFileSync(filename);
  const header = Buffer.allocUnsafe(100);
  file.copy(header, 0, 0, 100);
  return header;
  // file은 함수 종료 후 GC 대상이 됨
}
