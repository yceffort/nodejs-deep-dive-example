/**
 * 예제 7.1.27, 7.1.28, 7.1.29: events.once()와 events.on()의 에러 처리
 * 실행: node examples/part7/7-1/7-1-14-events-once-on.js
 */
import { once, on, EventEmitter } from 'node:events';

// 예제 7.1.27: once()의 자동 'error' 이벤트 가로채기
{
  const emitter = new EventEmitter();
  process.nextTick(() => emitter.emit('error', new Error('연결 거부')));

  try {
    await once(emitter, 'connect');
  } catch (err) {
    console.log(`[once → 거부] ${err.message}`);
  }
}

// 예제 7.1.28: once(emitter, 'error')는 에러 이벤트를 정상 이행으로 수신
{
  const emitter2 = new EventEmitter();
  process.nextTick(() => emitter2.emit('error', new Error('예상된 에러')));

  const [err] = await once(emitter2, 'error');
  console.log(`[once('error') → 이행] ${err.message}`);
}

// 예제 7.1.29: events.on()의 AsyncIterator와 에러 처리
{
  const emitter3 = new EventEmitter();

  process.nextTick(() => {
    emitter3.emit('data', 'A');
    emitter3.emit('data', 'B');
    emitter3.emit('error', new Error('스트림 중단'));
  });

  try {
    for await (const [value] of on(emitter3, 'data')) {
      console.log(`[on] ${value}`);
    }
  } catch (err) {
    console.log(`[on → throw] ${err.message}`);
  }
}
