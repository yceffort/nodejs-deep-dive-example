/**
 * 예제 3.43 배압을 고려한 스트림 처리
 * 실행: node examples/part3/3-2/3-2-43-backpressure-stream-copy.js
 */

const fs = require('fs');

// 나쁜 예: 배압 무시
function copyFileBad(src, dest) {
  const reader = fs.createReadStream(src);
  const writer = fs.createWriteStream(dest);

  reader.on('data', (chunk) => {
    writer.write(chunk); // 반환값 무시 - 메모리 폭발 위험
  });
}

// 좋은 예: 배압 처리
function copyFileGood(src, dest) {
  const reader = fs.createReadStream(src);
  const writer = fs.createWriteStream(dest);

  reader.on('data', (chunk) => {
    const canContinue = writer.write(chunk);

    if (!canContinue) {
      // 쓰기 버퍼가 가득 참 - 읽기 일시 중단
      reader.pause();

      writer.once('drain', () => {
        // 쓰기 버퍼가 비워짐 - 읽기 재개
        reader.resume();
      });
    }
  });

  reader.on('end', () => writer.end());
}
