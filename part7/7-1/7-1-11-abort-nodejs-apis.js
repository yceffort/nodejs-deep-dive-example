/**
 * 예제 7.1.20, 7.1.21: Node.js 내장 API의 AbortSignal 지원
 * 실행: node examples/part7/7-1/7-1-11-abort-nodejs-apis.js
 */
import { setTimeout as delay } from 'node:timers/promises';
import { once, EventEmitter } from 'node:events';

// 예제 7.1.20: timers/promises의 AbortSignal 지원
{
  const controller = new AbortController();
  const { signal } = controller;

  // 50ms 후에 취소
  setTimeout(() => controller.abort(), 50);

  try {
    await delay(5000, '결과', { signal });
  } catch (err) {
    console.log(`[타이머 취소] ${err.name}: ${err.message}`);
  }
}

// 예제 7.1.21: events.once()와 AbortSignal의 조합
{
  const emitter = new EventEmitter();
  const ac = new AbortController();

  // 100ms 후에 취소: 이벤트가 오지 않을 경우를 대비한다
  setTimeout(() => ac.abort(), 100);

  try {
    await once(emitter, 'connect', { signal: ac.signal });
  } catch (err) {
    console.log(`[이벤트 대기 취소] ${err.name}: ${err.message}`);
  }
}
