/**
 * 예제 3.35 Transform 스트림으로 대용량 파일 처리
 * 실행: node examples/part3/3-2/3-2-35-transform-stream.js
 */

import fs from 'fs';
import path from 'path';
import { Transform } from 'stream';

// XOR 암호화 변환 스트림
class XorTransform extends Transform {
  constructor(key) {
    super();
    this.key = key;
    this.keyIndex = 0;
  }

  _transform(chunk, encoding, callback) {
    const output = Buffer.allocUnsafe(chunk.length);

    for (let i = 0; i < chunk.length; i++) {
      output[i] = chunk[i] ^ this.key[this.keyIndex];
      this.keyIndex = (this.keyIndex + 1) % this.key.length;
    }

    callback(null, output);
  }
}

const key = Buffer.from('secret-key');
const xor = new XorTransform(key);

// 대용량 파일 스트리밍 암호화
const inputPath = path.join(import.meta.dirname, 'large-video.mp4');
const outputPath = path.join(import.meta.dirname, 'encrypted.bin');

fs.writeFileSync(inputPath, Buffer.alloc(512 * 1024, 3));

const reader = fs.createReadStream(inputPath);
const writer = fs.createWriteStream(outputPath);

reader.on('error', (err) => {
  console.error('읽기 오류:', err.message);
});

writer.on('error', (err) => {
  console.error('쓰기 오류:', err.message);
});

writer.on('finish', () => {
  fs.unlinkSync(inputPath);
  fs.unlinkSync(outputPath);
});

reader.pipe(xor).pipe(writer);
