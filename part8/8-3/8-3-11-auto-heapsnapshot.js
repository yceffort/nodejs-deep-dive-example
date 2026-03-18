/**
 * heapUsed 임계값 초과 시 자동 Heap Snapshot 수집
 *
 * 실행: node examples/part8/8-3/8-3-11-auto-heapsnapshot.js
 *
 * 5초마다 heapUsed를 확인하고, 임계값(70MB)을 넘으면
 * 자동으로 Heap Snapshot을 저장한다.
 * 8.2.5.2의 ELD 자동 프로파일링 패턴을 메모리 영역에 적용한 것이다.
 */
import v8 from 'node:v8'
import { mkdirSync, unlinkSync, readdirSync } from 'node:fs'

const HEAP_THRESHOLD_MB = 70
const COOLDOWN_MS = 60_000
const CHECK_INTERVAL_MS = 5_000
const SNAPSHOT_DIR = './heap-snapshots'

mkdirSync(SNAPSHOT_DIR, { recursive: true })

let isCapturing = false
let lastCaptureTime = 0

function captureHeapSnapshot(heapMB) {
  if (isCapturing) return
  const now = Date.now()
  if (now - lastCaptureTime < COOLDOWN_MS) return

  isCapturing = true
  lastCaptureTime = now

  console.log(
    `[heap-monitor] heapUsed ${heapMB.toFixed(0)}MB — 스냅샷 수집 시작`,
  )

  try {
    const filename = v8.writeHeapSnapshot(
      `${SNAPSHOT_DIR}/heap-${now}.heapsnapshot`,
    )
    console.log(`[heap-monitor] 저장 완료: ${filename}`)
  } finally {
    isCapturing = false
  }
}

const monitor = setInterval(() => {
  const { heapUsed } = process.memoryUsage()
  const heapMB = heapUsed / 1024 / 1024

  if (heapMB > HEAP_THRESHOLD_MB) {
    captureHeapSnapshot(heapMB)
  }
}, CHECK_INTERVAL_MS)

// --- 데모: 메모리 누수 시뮬레이션 ---
const leaked = []

const leaker = setInterval(() => {
  for (let i = 0; i < 10_000; i++) {
    leaked.push({
      id: leaked.length,
      data: new Array(20).fill(`item-${leaked.length}`),
    })
  }
  const { heapUsed } = process.memoryUsage()
  console.log(`heapUsed: ${(heapUsed / 1024 / 1024).toFixed(1)}MB`)
}, 1000)

// 30초 후 종료 및 정리
setTimeout(() => {
  clearInterval(monitor)
  clearInterval(leaker)
  console.log(`\n최종 leaked 객체 수: ${leaked.length}`)

  // 생성된 스냅샷 파일 정리
  const files = readdirSync(SNAPSHOT_DIR)
  for (const file of files) {
    unlinkSync(`${SNAPSHOT_DIR}/${file}`)
    console.log(`정리: ${file}`)
  }
}, 30_000)
