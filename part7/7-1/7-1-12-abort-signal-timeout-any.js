/**
 * 예제 7.1.22, 7.1.23, 7.1.24: AbortSignal.timeout()과 AbortSignal.any()
 * 실행: node examples/part7/7-1/7-1-12-abort-signal-timeout-any.js
 */
import { setTimeout as delay } from 'node:timers/promises';

// 예제 7.1.22: AbortSignal.timeout()과 Node.js API의 에러 래핑
{
  try {
    await delay(10000, '완료', { signal: AbortSignal.timeout(100) });
  } catch (err) {
    console.log(`err.name: ${err.name}`);                // AbortError
    console.log(`err.code: ${err.code}`);                // ABORT_ERR
    console.log(`err.cause?.name: ${err.cause?.name}`);  // TimeoutError
  }
}

console.log('---');

// 예제 7.1.23: 취소 원인을 안정적으로 구분하는 패턴
function isTimeoutError(err) {
  return err.name === 'TimeoutError' || err.cause?.name === 'TimeoutError';
}

// 예제 7.1.24: AbortSignal.any()로 사용자 취소와 타임아웃을 합성
{
  const userController = new AbortController();

  const combined = AbortSignal.any([
    userController.signal,
    AbortSignal.timeout(5000),
  ]);

  // 100ms 후 사용자가 취소한다
  setTimeout(() => userController.abort(), 100);

  try {
    await delay(10000, '완료', { signal: combined });
  } catch (err) {
    console.log(`err.name: ${err.name}`);                // AbortError
    console.log(`err.cause?.name: ${err.cause?.name}`);  // AbortError
  }
}
