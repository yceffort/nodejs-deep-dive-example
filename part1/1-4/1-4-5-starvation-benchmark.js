// examples/part1/1-4/1-4-5-starvation-benchmark.js
import fs from 'fs'

const iterations = 100000

function benchmark(name, scheduleFn) {
  return new Promise(resolve => {
    const start = Date.now()

    fs.readFile(import.meta.filename, () => {
      const ioTime = Date.now() - start
      console.log(`${name}: I/O 완료까지 ${ioTime}ms`)
      resolve()
    })

    let count = 0
    function recursive() {
      if (count++ < iterations) {
        scheduleFn(recursive)
      }
    }
    recursive()
  })
}

async function run() {
  console.log(`각 API로 ${iterations.toLocaleString()}회 재귀 호출 시 I/O 지연 시간:\n`)

  await benchmark('nextTick      ', fn => process.nextTick(fn))
  await benchmark('queueMicrotask', fn => queueMicrotask(fn))
  await benchmark('Promise.then  ', fn => Promise.resolve().then(fn))
  await benchmark('setImmediate  ', fn => setImmediate(fn))
}

run()
