/**
 * 예제 6.1.12 워커 풀: 시작 비용 분할상환
 *
 * 실행: node examples/part6/6-1/6-1-12-worker-pool.js
 *
 * WorkerPool 클래스는 고정 크기의 워커를 미리 생성해두고 재사용한다.
 * new Worker() 시작 비용(~13ms)을 풀 생성 시 한 번만 부담하고,
 * 이후 작업은 살아있는 워커에게 postMessage로 위임한다.
 */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

// ── 워커 역할 ──────────────────────────────────────────────────────────────
if (!isMainThread) {
  parentPort.on('message', (n) => {
    function fibonacci(n) {
      if (n <= 1) return n;
      return fibonacci(n - 1) + fibonacci(n - 2);
    }
    parentPort.postMessage(fibonacci(n));
  });
  // 이벤트 루프를 유지하여 풀에서 재사용될 수 있도록 한다.
}

// ── 메인 역할 ──────────────────────────────────────────────────────────────
else {
  class WorkerPool {
    #workers = [];
    #queue = [];
    #idle = new Set();
    #pending = new Map(); // worker → { resolve, reject }
    #workerFile;
    #closing = false;

    constructor(workerFile, poolSize) {
      this.#workerFile = workerFile;
      for (let i = 0; i < poolSize; i++) {
        this.#createWorker();
      }
    }

    #createWorker() {
      const worker = new Worker(this.#workerFile);

      worker.on('message', (result) => {
        const pending = this.#pending.get(worker);
        if (!pending) return;
        this.#pending.delete(worker);
        this.#idle.add(worker);
        pending.resolve(result);
        this.#dispatch();
      });

      worker.on('error', (err) => {
        this.#replaceWorker(worker, err);
      });

      worker.on('exit', (code) => {
        if (!this.#closing && code !== 0) {
          this.#replaceWorker(worker, new Error(`Worker stopped with exit code ${code}`));
        }
      });

      this.#workers.push(worker);
      this.#idle.add(worker);
    }

    #replaceWorker(worker, err) {
      if (!this.#workers.includes(worker)) return;

      const pending = this.#pending.get(worker);
      this.#pending.delete(worker);
      this.#idle.delete(worker);
      this.#workers = this.#workers.filter((w) => w !== worker);

      pending?.reject(err);

      if (!this.#closing) {
        this.#createWorker();
        this.#dispatch();
      }
    }

    #dispatch() {
      if (this.#closing) return;
      if (this.#queue.length === 0 || this.#idle.size === 0) return;
      const [worker] = this.#idle;
      this.#idle.delete(worker);
      const { data, resolve, reject } = this.#queue.shift();
      this.#pending.set(worker, { resolve, reject });
      worker.postMessage(data);
    }

    run(data) {
      if (this.#closing) {
        return Promise.reject(new Error('WorkerPool is terminating'));
      }

      return new Promise((resolve, reject) => {
        this.#queue.push({ data, resolve, reject });
        this.#dispatch();
      });
    }

    terminate() {
      this.#closing = true;
      const closingError = new Error('WorkerPool is terminating');

      for (const { reject } of this.#queue.splice(0)) {
        reject(closingError);
      }
      for (const { reject } of this.#pending.values()) {
        reject(closingError);
      }
      this.#pending.clear();
      this.#idle.clear();

      return Promise.all(this.#workers.map((w) => w.terminate()));
    }
  }

  // 4코어 풀로 fibonacci(40)을 6번 처리
  // 풀 크기 4: 처음 4개 동시 처리, 남은 2개는 빈 워커 생기는 즉시 처리
  const POOL_SIZE = 4;
  const TASKS = [40, 40, 40, 40, 40, 40];

  const pool = new WorkerPool(fileURLToPath(import.meta.url), POOL_SIZE);

  const start = performance.now();
  const results = await Promise.all(TASKS.map((n) => pool.run(n)));
  const elapsed = (performance.now() - start).toFixed(0);

  console.log(`풀 크기: ${POOL_SIZE}, 작업 수: ${TASKS.length}`);
  console.log(`총 소요: ${elapsed}ms`);
  console.log(`결과 샘플: fib(40) = ${results[0]}`);
  // fibonacci(40) 하나에 걸리는 시간의 약 2배로 6개 처리 완료
  // (4개 동시 → 2개 동시의 2라운드)

  await pool.terminate();
}
