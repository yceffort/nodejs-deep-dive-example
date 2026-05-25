/**
 * Inspector HeapProfiler로 Heap Snapshot 스트리밍 수집
 *
 * 실행: node examples/part8/8-3/8-3-9-inspector-heapsnapshot.js
 *
 * inspector 모듈의 HeapProfiler 도메인을 사용하여
 * 힙 스냅샷을 청크 단위로 수신하고 파일에 저장한다.
 */
import { Session } from 'node:inspector/promises'
import { openSync, writeSync, closeSync, statSync, unlinkSync } from 'node:fs'

const session = new Session()
session.connect()

const filepath = 'inspector-snapshot.heapsnapshot'
const fd = openSync(filepath, 'w')
let chunks = 0

session.on('HeapProfiler.addHeapSnapshotChunk', (message) => {
  writeSync(fd, message.params.chunk)
  chunks++
})

await session.post('HeapProfiler.takeHeapSnapshot')

closeSync(fd)
session.disconnect()

const { size } = statSync(filepath)
console.log(`snapshot saved: ${filepath}`)
console.log(`chunks received: ${chunks}`)
console.log(`file size: ${(size / 1024 / 1024).toFixed(1)}MB`)

// 정리
unlinkSync(filepath)
