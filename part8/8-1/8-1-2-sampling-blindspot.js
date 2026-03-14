/**
 * setTimeout 기반 측정의 사각지대 시연
 *
 * 1초 간격으로 측정하는 동안, 그 사이에 발생하는
 * 짧은 블로킹(80ms)이 포착되지 않는 것을 보여준다.
 *
 * 실행: node examples/part8/8-1/8-1-2-sampling-blindspot.js
 */

const INTERVAL = 1000
let missedBlocks = 0
let detectedBlocks = 0

function measureLag() {
  const start = process.hrtime.bigint()

  setTimeout(() => {
    const elapsed = Number(process.hrtime.bigint() - start) / 1e6
    const lag = elapsed - INTERVAL

    if (lag > 10) {
      detectedBlocks++
      console.log(`[감지됨] lag: ${lag.toFixed(1)}ms`)
    }

    measureLag()
  }, INTERVAL)
}

measureLag()

// 200ms 간격으로 80ms짜리 블로킹을 반복 발생시킨다.
// 1초 간격 측정으로는 이 짧은 블로킹을 모두 포착할 수 없다.
const blocker = setInterval(() => {
  missedBlocks++
  const end = Date.now() + 80
  while (Date.now() < end) {}
}, 200)

setTimeout(() => {
  clearInterval(blocker)
  setTimeout(() => {
    console.log(`\n총 블로킹 발생: ${missedBlocks}회`)
    console.log(`측정에서 감지: ${detectedBlocks}회`)
    console.log(`놓친 비율: ${(((missedBlocks - detectedBlocks) / missedBlocks) * 100).toFixed(0)}%`)
    process.exit(0)
  }, 2000)
}, 5000)
