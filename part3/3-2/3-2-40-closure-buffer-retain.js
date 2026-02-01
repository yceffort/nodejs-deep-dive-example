/**
 * 예제 3.40 클로저에 의한 Buffer 참조 유지
 * 실행: node examples/part3/3-2/3-2-40-closure-buffer-retain.js
 */

const EventEmitter = require('events');

const emitter = new EventEmitter();

function setupHandler() {
  const largeBuffer = Buffer.alloc(50 * 1024 * 1024); // 50MB

  // 클로저가 largeBuffer를 참조
  emitter.on('data', (chunk) => {
    // largeBuffer를 사용하지 않더라도 참조는 유지됨
    console.log('받은 데이터:', chunk.length);
  });
}

setupHandler();
// largeBuffer는 함수가 끝났지만, 이벤트 핸들러가 살아있는 한 해제되지 않음
