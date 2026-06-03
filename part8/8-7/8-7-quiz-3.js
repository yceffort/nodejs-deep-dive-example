// examples/part8/8-7/8-7-quiz-3.js
import { Worker, isMainThread, parentPort } from 'node:worker_threads'

if (isMainThread) {
  // 메인 스레드: 메모리 누수가 있는 서버 시뮬레이션
  const leaks = []
  setInterval(() => {
    leaks.push(Buffer.alloc(1024 * 1024))
  }, 1000)

  // Worker에게 힙 스냅샷 수집 요청
  const worker = new Worker(new URL(import.meta.url))
  setTimeout(() => worker.postMessage('collect'), 5000)
  worker.on('message', (msg) => console.log(msg))
} else {
  // Worker 스레드: 힙 스냅샷 수집
  const { Session } = await import('node:inspector/promises')

  parentPort.on('message', async () => {
    const session = new Session()
    session.connect()

    const chunks = []
    session.on('HeapProfiler.addHeapSnapshotChunk', ({ params }) => {
      chunks.push(params.chunk)
    })

    await session.post('HeapProfiler.takeHeapSnapshot')
    session.disconnect()

    parentPort.postMessage(`스냅샷 수집 완료: ${chunks.join('').length} bytes`)
  })
}
