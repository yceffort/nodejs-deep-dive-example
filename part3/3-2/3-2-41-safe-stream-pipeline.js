/**
 * 예제 3.41 안전한 스트림 파이프라인
 * 실행: node examples/part3/3-2/3-2-41-safe-stream-pipeline.js
 */

const fs = require('fs');
const zlib = require('zlib');

// 나쁜 예: 에러 처리 없는 파이프라인
function compressBad(input, output) {
  fs.createReadStream(input)
    .pipe(zlib.createGzip())
    .pipe(fs.createWriteStream(output));
  // 중간에 에러 발생 시 스트림이 정리되지 않음
}

// 좋은 예: stream.pipeline 사용
const { pipeline } = require('stream');

function compressGood(input, output, callback) {
  pipeline(
    fs.createReadStream(input),
    zlib.createGzip(),
    fs.createWriteStream(output),
    (err) => {
      if (err) {
        console.error('압축 실패:', err);
      }
      callback(err);
    }
  );
  // pipeline은 에러 발생 시 모든 스트림을 자동으로 정리
}
