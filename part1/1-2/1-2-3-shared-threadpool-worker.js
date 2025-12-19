const { parentPort } = require('node:worker_threads')
const crypto = require('node:crypto')

const ITERATIONS = 4

function heavyTask(label) {
  const start = Date.now()
  crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {
    parentPort.postMessage(`${label}: ${Date.now() - start}ms`)
  })
}

parentPort.postMessage('[워커] 작업 시작')
for (let i = 1; i <= ITERATIONS; i++) {
  heavyTask(`[워커] 작업 ${i}`)
}
