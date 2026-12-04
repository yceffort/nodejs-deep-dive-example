import ivm from 'isolated-vm'
import { performance } from 'node:perf_hooks'
import process from 'node:process'

const WARMUP = 50
const ITERATIONS = 1000

function percentile(sortedArr, p) {
  const rank = (p / 100) * (sortedArr.length - 1)
  const lo = Math.floor(rank)
  const hi = Math.ceil(rank)
  if (lo === hi) return sortedArr[lo]
  const w = rank - lo
  return sortedArr[lo] * (1 - w) + sortedArr[hi] * w
}

function summarize(label, samples) {
  const sorted = [...samples].sort((a, b) => a - b)
  const mean = sorted.reduce((s, v) => s + v, 0) / sorted.length
  console.log(`\n[${label}] n=${sorted.length}`)
  console.log(`  min   : ${sorted[0].toFixed(3)} ms`)
  console.log(`  p50   : ${percentile(sorted, 50).toFixed(3)} ms`)
  console.log(`  p95   : ${percentile(sorted, 95).toFixed(3)} ms`)
  console.log(`  p99   : ${percentile(sorted, 99).toFixed(3)} ms`)
  console.log(`  max   : ${sorted[sorted.length - 1].toFixed(3)} ms`)
  console.log(`  mean  : ${mean.toFixed(3)} ms`)
}

console.log('V8 Isolate startup benchmark')
console.log('----------------------------')
console.log(`Node.js       : ${process.version}`)
console.log(`Platform      : ${process.platform} ${process.arch}`)
console.log(`isolated-vm   : ${ivm.constructor?.name ? '6.x' : 'unknown'}`)
console.log(`Warmup        : ${WARMUP}`)
console.log(`Iterations    : ${ITERATIONS}`)

{
  const coldSample = performance.now()
  const coldIso = new ivm.Isolate()
  const coldElapsed = performance.now() - coldSample
  coldIso.dispose()
  console.log(`\n[first-ever Isolate in process] ${coldElapsed.toFixed(3)} ms`)
}

for (let i = 0; i < WARMUP; i++) {
  const iso = new ivm.Isolate()
  iso.dispose()
}

const createOnly = []
for (let i = 0; i < ITERATIONS; i++) {
  const start = performance.now()
  const iso = new ivm.Isolate()
  createOnly.push(performance.now() - start)
  iso.dispose()
}
summarize('Isolate 생성만', createOnly)

const createAndContext = []
for (let i = 0; i < ITERATIONS; i++) {
  const start = performance.now()
  const iso = new ivm.Isolate()
  const ctx = iso.createContextSync()
  createAndContext.push(performance.now() - start)
  ctx.release()
  iso.dispose()
}
summarize('Isolate + Context 생성', createAndContext)

const createExecDispose = []
for (let i = 0; i < ITERATIONS; i++) {
  const start = performance.now()
  const iso = new ivm.Isolate()
  const ctx = iso.createContextSync()
  const script = iso.compileScriptSync('1 + 1')
  script.runSync(ctx)
  createExecDispose.push(performance.now() - start)
  ctx.release()
  iso.dispose()
}
summarize('Isolate + Context + "1+1" 실행', createExecDispose)
