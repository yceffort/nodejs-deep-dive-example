/**
 * Worker Threads의 격리 범위와 한계
 *
 * 실행: node examples/part5/5-2/5-2-11-worker-isolation.js
 */
import { Worker } from 'node:worker_threads'

globalThis.SECRET_KEY = 'sk-main-thread-secret'

const worker = new Worker(`
  const { parentPort } = require('node:worker_threads');

  // 1) 프로토타입 체인으로 process 접근: Worker 내부의 process 객체
  const proc = ({}).constructor.constructor('return process')();
  parentPort.postMessage({
    step: 1,
    pid: proc.pid,
    version: proc.version,
  });

  // 2) 메인 스레드의 전역 변수에 접근 시도
  parentPort.postMessage({
    step: 2,
    secretType: typeof SECRET_KEY, // undefined
  });

  // 3) 파일 시스템 접근 시도: Worker에서 fs 모듈 사용 가능
  const fs = require('node:fs');
  try {
    fs.readFileSync('/etc/passwd', 'utf8');
    parentPort.postMessage({ step: 3, fsRead: true });
  } catch (err) {
    parentPort.postMessage({ step: 3, fsRead: false });
  }
`, { eval: true })

worker.on('message', (msg) => {
  if (msg.step === 1) console.log('Worker pid:', msg.pid, msg.version)
  if (msg.step === 2) console.log('메인 SECRET_KEY 접근:', msg.secretType)
  if (msg.step === 3) console.log('/etc/passwd 읽기:', msg.fsRead ? '성공' : '실패')
})
