/**
 * Semaphore를 구현하여 동시 실행 수를 제한하는 예제
 *
 * 실행: node examples/part6/6-4/6-4-6-semaphore.js
 */

class Semaphore {
  #permits;
  #waiting = [];

  constructor(permits) {
    this.#permits = permits;
  }

  async acquire() {
    if (this.#permits > 0) {
      this.#permits--;
      return;
    }
    await new Promise((resolve) => this.#waiting.push(resolve));
  }

  release() {
    if (this.#waiting.length > 0) {
      const resolve = this.#waiting.shift();
      resolve();
    } else {
      this.#permits++;
    }
  }
}

// 외부 API 호출을 시뮬레이션한다
let activeRequests = 0;
let maxConcurrent = 0;

async function callExternalAPI(id) {
  activeRequests++;
  if (activeRequests > maxConcurrent) maxConcurrent = activeRequests;
  console.log(`  [API] 요청 #${id} 시작 (동시 실행: ${activeRequests})`);
  await new Promise((resolve) => setTimeout(resolve, 100));
  activeRequests--;
  return `result-${id}`;
}

// 제한 없이 — 10개 요청이 동시에 실행된다
console.log('=== 제한 없이 ===');
activeRequests = 0;
maxConcurrent = 0;

const start1 = performance.now();
await Promise.all(
  Array.from({ length: 10 }, (_, i) => callExternalAPI(i + 1))
);
console.log(`최대 동시 실행: ${maxConcurrent}, 소요 시간: ${Math.round(performance.now() - start1)}ms\n`);

// Semaphore(3)으로 동시 실행을 3개로 제한한다
console.log('=== Semaphore(3) ===');
activeRequests = 0;
maxConcurrent = 0;

const sem = new Semaphore(3);

async function callWithLimit(id) {
  await sem.acquire();
  try {
    return await callExternalAPI(id);
  } finally {
    sem.release();
  }
}

const start2 = performance.now();
await Promise.all(
  Array.from({ length: 10 }, (_, i) => callWithLimit(i + 1))
);
console.log(`최대 동시 실행: ${maxConcurrent}, 소요 시간: ${Math.round(performance.now() - start2)}ms`);
