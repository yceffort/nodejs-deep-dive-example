/**
 * 예제 7.2.11 비동기 리스너의 재귀 폭탄
 *
 * unhandledRejection 리스너를 async로 선언하면,
 * 리스너 안의 비동기 실패가 새로운 미처리 거부를 만들어
 * 무한 재귀에 빠질 수 있다.
 *
 * 실행: node examples/part7/7-2/7-2-11-recursive-bomb.js
 */

let count = 0;

process.on('unhandledRejection', async (reason) => {
  count++;
  console.error(`[unhandledRejection #${count}] ${reason.message}`);

  if (count >= 5) {
    console.error('재귀 폭탄 감지: 강제 종료');
    process.exit(1);
  }

  // 비동기 로깅 실패 시뮬레이션
  // async 함수의 반환 Promise가 거부되어 새로운 unhandledRejection과 이 리스너 재호출로 이어진다
  await Promise.reject(new Error(`로깅 실패 (${count}회차)`));
});

// 최초 미처리 거부
Promise.reject(new Error('최초 에러'));
