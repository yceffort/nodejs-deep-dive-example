/**
 * 예제 3.47 Worker Thread로 해시 계산 분산
 * 실행: node examples/part3/3-2/3-2-47-worker-thread-hash.js
 */

const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const crypto = require('crypto');

if (isMainThread) {
  // 메인 스레드: Worker에 작업 위임
  function hashInWorker(buffer) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(__filename, {
        workerData: buffer
      });

      worker.on('message', resolve);
      worker.on('error', reject);
    });
  }

  // 사용 예
  const data = Buffer.alloc(100 * 1024 * 1024); // 100MB
  hashInWorker(data).then(hash => {
    console.log('해시:', hash);
  });
} else {
  // Worker 스레드: 실제 계산 수행
  const hash = crypto.createHash('sha256')
    .update(workerData)
    .digest('hex');

  parentPort.postMessage(hash);
}
