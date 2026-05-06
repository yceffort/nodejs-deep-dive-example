/**
 * captureRejections: async 리스너의 Promise 거부를 'error' 이벤트로 변환
 * 실행: node examples/part7/7-1/7-1-6-capture-rejections.js
 */
import { EventEmitter } from 'node:events';

// === 문제: async 리스너에서 throw하면 'error' 이벤트가 아닌 unhandledRejection이 된다 ===
const unsafeEmitter = new EventEmitter();

unsafeEmitter.on('error', (err) => {
  console.log(`[error 이벤트] ${err.message}`);
});

unsafeEmitter.on('request', async () => {
  throw new Error('DB 연결 실패');
  // 이 에러는 'error' 이벤트로 가지 않는다. unhandledRejection이 된다
});

process.on('unhandledRejection', (err) => {
  console.log(`[unhandledRejection] ${err.message}`);
});

unsafeEmitter.emit('request');

// === 해결: captureRejections 옵션 사용 ===
setTimeout(() => {
  const safeEmitter = new EventEmitter({ captureRejections: true });

  safeEmitter.on('error', (err) => {
    console.log(`[captureRejections → error 이벤트] ${err.message}`);
  });

  safeEmitter.on('request', async () => {
    throw new Error('타임아웃 초과');
    // captureRejections가 이 거부를 잡아 'error' 이벤트로 변환한다
  });

  safeEmitter.emit('request');
}, 100);

// === Symbol.for('nodejs.rejection')으로 커스텀 거부 핸들러 정의 ===
setTimeout(() => {
  const customEmitter = new EventEmitter({ captureRejections: true });

  customEmitter[Symbol.for('nodejs.rejection')] = function(err, eventName) {
    console.log(`[nodejs.rejection] 이벤트 '${eventName}'에서 거부 발생: ${err.message}`);
  };

  customEmitter.on('query', async () => {
    throw new Error('쿼리 실패');
  });

  customEmitter.emit('query');
}, 200);
