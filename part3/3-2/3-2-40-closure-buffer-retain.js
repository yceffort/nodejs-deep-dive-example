/**
 * 예제 3.2.32 클로저에 의한 Buffer 참조 유지
 * 실행: node examples/part3/3-2/3-2-40-closure-buffer-retain.js
 */

import EventEmitter from 'node:events'

const emitter = new EventEmitter()

function setupHandler() {
  const largeBuffer = Buffer.alloc(50 * 1024 * 1024) // 50MB

  // 클로저가 largeBuffer를 참조
  emitter.on('data', (chunk) => {
    // 핸들러가 largeBuffer를 참조하므로 함수 종료 후에도 해제되지 않음
    console.log('받은 데이터:', chunk.length, '버퍼 크기:', largeBuffer.length)
  })
}

setupHandler()
// largeBuffer는 함수가 끝났지만, 이벤트 핸들러가 살아있는 한 해제되지 않음
