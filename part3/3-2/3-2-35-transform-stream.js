/**
 * 예제 3.35 Transform 스트림으로 대용량 파일 처리
 * 실행: node examples/part3/3-2/3-2-35-transform-stream.js
 */

const fs = require('fs');
const path = require('path');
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

// 테스트
const inputFile = path.join(__dirname, 'test-input.bin');
const encryptedFile = path.join(__dirname, 'test-encrypted.bin');
const decryptedFile = path.join(__dirname, 'test-decrypted.bin');

// 테스트 파일 생성 (1MB)
const testData = Buffer.alloc(1024 * 1024);
for (let i = 0; i < testData.length; i++) {
  testData[i] = i % 256;
}
fs.writeFileSync(inputFile, testData);
console.log('테스트 파일 생성:', inputFile);

const key = Buffer.from('secret-key');

// 암호화
console.log('\n암호화 시작...');
const encryptStream = new XorTransform(key);

fs.createReadStream(inputFile)
  .pipe(encryptStream)
  .pipe(fs.createWriteStream(encryptedFile))
  .on('finish', () => {
    console.log('암호화 완료:', encryptedFile);

    // 복호화 (XOR은 같은 키로 다시 적용하면 복호화됨)
    console.log('\n복호화 시작...');
    const decryptStream = new XorTransform(key);

    fs.createReadStream(encryptedFile)
      .pipe(decryptStream)
      .pipe(fs.createWriteStream(decryptedFile))
      .on('finish', () => {
        console.log('복호화 완료:', decryptedFile);

        // 검증
        const original = fs.readFileSync(inputFile);
        const decrypted = fs.readFileSync(decryptedFile);

        console.log('\n검증:');
        console.log('원본과 복호화 결과 일치:', original.equals(decrypted));

        // 정리
        fs.unlinkSync(inputFile);
        fs.unlinkSync(encryptedFile);
        fs.unlinkSync(decryptedFile);
        console.log('\n테스트 파일 정리 완료');
      });
  });
