/**
 * 큐 기반 순차 처리로 작업 순서를 보장하는 예제
 *
 * 실행: node examples/part6/6-4/6-4-7-async-queue.js
 */

class AsyncQueue {
  #queue = [];
  #processing = false;

  enqueue(task) {
    return new Promise((resolve, reject) => {
      this.#queue.push({ task, resolve, reject });
      this.#process();
    });
  }

  async #process() {
    if (this.#processing) return;
    this.#processing = true;

    while (this.#queue.length > 0) {
      const { task, resolve, reject } = this.#queue.shift();
      try {
        const result = await task();
        resolve(result);
      } catch (err) {
        reject(err);
      }
    }

    this.#processing = false;
  }
}

// 로그 파일에 순차적으로 기록하는 시나리오
const log = [];

async function writeLog(message) {
  // 파일 쓰기를 시뮬레이션한다
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 50));
  log.push(message);
  console.log(`  기록: ${message}`);
}

// 큐 없이 — 순서가 보장되지 않는다
console.log('=== 큐 없이 ===');
await Promise.all([
  writeLog('1번 로그'),
  writeLog('2번 로그'),
  writeLog('3번 로그'),
  writeLog('4번 로그'),
  writeLog('5번 로그'),
]);
console.log('기록 순서:', log.join(' → '), '\n');

// 큐 사용 — 순서가 보장된다
log.length = 0;
const queue = new AsyncQueue();

console.log('=== AsyncQueue 사용 ===');
await Promise.all([
  queue.enqueue(() => writeLog('1번 로그')),
  queue.enqueue(() => writeLog('2번 로그')),
  queue.enqueue(() => writeLog('3번 로그')),
  queue.enqueue(() => writeLog('4번 로그')),
  queue.enqueue(() => writeLog('5번 로그')),
]);
console.log('기록 순서:', log.join(' → '));
