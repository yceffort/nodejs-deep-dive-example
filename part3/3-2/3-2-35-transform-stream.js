/**
 * 예제 3.35 Transform 스트림으로 대용량 파일 처리
 * 실행: node examples/part3/3-2/3-2-35-transform-stream.js
 */

const fs = require('fs');
const { Transform } = require('stream');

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
fs.createReadStream('large-video.mp4')
  .pipe(xor)
  .pipe(fs.createWriteStream('encrypted.bin'));
