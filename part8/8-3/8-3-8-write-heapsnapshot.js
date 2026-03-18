/**
 * v8.writeHeapSnapshot()으로 Heap Snapshot 수집
 *
 * 실행: node examples/part8/8-3/8-3-8-write-heapsnapshot.js
 *
 * v8.writeHeapSnapshot()과 v8.getHeapSnapshot()의 사용법을 보여준다.
 */
import v8 from 'node:v8'
import { createWriteStream } from 'node:fs'
import { pipeline } from 'node:stream/promises'
import { createGzip } from 'node:zlib'
import { stat, unlink } from 'node:fs/promises'

// 누수 데이터 시뮬레이션 — 스냅샷에 의미 있는 객체를 남기기 위함
const leaked = []
for (let i = 0; i < 1000; i++) {
  leaked.push({ id: i, data: `payload-${i}` })
}

// --- 방법 1: v8.writeHeapSnapshot() ---
console.log('--- v8.writeHeapSnapshot() ---')
const filename = v8.writeHeapSnapshot()
const { size } = await stat(filename)
console.log(`saved: ${filename}`)
console.log(`file size: ${(size / 1024 / 1024).toFixed(1)}MB`)
console.log(`heap used: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`)

// --- 방법 2: v8.getHeapSnapshot() → gzip 압축 저장 ---
console.log('\n--- v8.getHeapSnapshot() + gzip ---')
const gzPath = './heap-compressed.heapsnapshot.gz'
await pipeline(
  v8.getHeapSnapshot(),
  createGzip(),
  createWriteStream(gzPath),
)
const gzStat = await stat(gzPath)
console.log(`compressed: ${gzPath}`)
console.log(`compressed size: ${(gzStat.size / 1024 / 1024).toFixed(1)}MB`)
console.log(`compression ratio: ${Math.round((1 - gzStat.size / size) * 100)}%`)

// 정리
await unlink(filename)
await unlink(gzPath)
