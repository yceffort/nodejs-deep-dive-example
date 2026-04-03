// examples/part8/8-6/8-6-4-conditional-heap-snapshot.js
import { Session } from 'node:inspector/promises'
import { createWriteStream } from 'node:fs'
import v8 from 'node:v8'

const HEAP_THRESHOLD = 0.5 // 힙 한도의 50%
let snapshotInProgress = false

async function collectHeapSnapshotIfNeeded() {
  if (snapshotInProgress) return
  const { heapUsed } = process.memoryUsage()
  const { heap_size_limit } = v8.getHeapStatistics()

  if (heapUsed / heap_size_limit < HEAP_THRESHOLD) return

  snapshotInProgress = true
  const filename = `heap-${Date.now()}.heapsnapshot`
  const stream = createWriteStream(filename)

  const session = new Session()
  session.connect()

  session.on('HeapProfiler.addHeapSnapshotChunk', ({ params }) => {
    stream.write(params.chunk)
  })

  console.log(
    `힙 사용량 ${Math.round((heapUsed / heap_size_limit) * 100)}% — 스냅샷 수집 시작`
  )
  await session.post('HeapProfiler.takeHeapSnapshot', {
    reportProgress: true,
  })

  stream.end()
  session.disconnect()
  snapshotInProgress = false
  console.log(`스냅샷 저장 완료: ${filename}`)
}

// 주기적으로 확인
setInterval(collectHeapSnapshotIfNeeded, 30_000)
