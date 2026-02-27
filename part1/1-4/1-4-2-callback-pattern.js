/**
 * 예제 1.4.9 콜백 기반 비동기 패턴
 * 실행: node examples/part1/1-4/1-4-2-callback-pattern.js
 */
// examples/part1/1-4/1-4-2-callback-pattern.js
// 초기 Node.js 스타일의 코드
import fs from 'fs'
fs.readFile(import.meta.filename, function(err, data) {
  if (err) {
    // 에러 처리
    return
  }
  // 데이터 처리
})
