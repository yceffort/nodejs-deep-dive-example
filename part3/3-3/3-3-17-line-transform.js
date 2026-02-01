/**
 * 예제 3.3.17 줄 단위 Transform
 * 실행: node examples/part3/3-3/3-3-17-line-transform.js
 */

import { Transform } from 'node:stream';

// 줄 단위로 분할하는 Transform
class LineTransform extends Transform {
  constructor(options) {
    super(options);
    this._buffer = '';
  }

  _transform(chunk, encoding, callback) {
    // 이전 버퍼에 새 청크 추가
    this._buffer += chunk.toString();

    // 줄 단위로 분할
    const lines = this._buffer.split('\n');

    // 마지막 불완전한 줄은 버퍼에 보관
    this._buffer = lines.pop();

    // 완성된 줄들을 푸시
    for (const line of lines) {
      if (line.trim()) {
        this.push(line + '\n');
      }
    }

    callback();
  }

  _flush(callback) {
    // 스트림 종료 시 남은 버퍼 처리
    if (this._buffer.trim()) {
      this.push(this._buffer + '\n');
    }
    callback();
  }
}

// 사용 예제
import { Readable } from 'node:stream';

const source = Readable.from([
  'first line\nsecond ',
  'line\nthird line\nfou',
  'rth line\n'
]);

const lineTransform = new LineTransform();

lineTransform.on('data', (line) => {
  console.log('Line:', line.toString().trim());
});

source.pipe(lineTransform);

// 출력:
// Line: first line
// Line: second line
// Line: third line
// Line: fourth line
