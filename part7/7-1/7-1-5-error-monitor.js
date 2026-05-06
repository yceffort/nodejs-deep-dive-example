/**
 * errorMonitor: 에러를 소비하지 않고 관찰하기
 * 실행: node examples/part7/7-1/7-1-5-error-monitor.js
 */
import { EventEmitter, errorMonitor } from 'node:events';

const emitter = new EventEmitter();

// errorMonitor 리스너는 일반 'error' 리스너보다 먼저 호출된다
emitter.on(errorMonitor, (err) => {
  console.log(`[모니터] 에러 감지: ${err.message}`);
});

// 일반 'error' 리스너
emitter.on('error', (err) => {
  console.log(`[핸들러] 에러 처리: ${err.message}`);
});

emitter.emit('error', new Error('연결 끊김'));
// [모니터] 에러 감지: 연결 끊김
// [핸들러] 에러 처리: 연결 끊김

// errorMonitor만 등록하고 일반 'error' 리스너가 없으면 프로세스는 여전히 종료된다
// 아래 코드의 주석을 해제하면 확인할 수 있다:
// const emitter2 = new EventEmitter();
// emitter2.on(errorMonitor, (err) => console.log(`[모니터] ${err.message}`));
// emitter2.emit('error', new Error('미처리 에러'));  // 프로세스 종료
