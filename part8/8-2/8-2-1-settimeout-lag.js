/**
 * setTimeout 기반 이벤트 루프 지연 측정
 *
 * 실행: node examples/part8/8-1/8-1-1-settimeout-lag.js
 */

const INTERVAL = 1000

function measureLag() {
  const start = process.hrtime.bigint()

  setTimeout(() => {
    const elapsed = Number(process.hrtime.bigint() - start) / 1e6
    const lag = elapsed - INTERVAL

    console.log(`expected: ${INTERVAL}ms | actual: ${elapsed.toFixed(1)}ms | lag: ${lag.toFixed(1)}ms`)

    measureLag()
  }, INTERVAL)
}

measureLag()

// 3초 후 이벤트 루프를 의도적으로 블로킹
setTimeout(() => {
  console.log('\n--- 500ms 블로킹 시작 ---')
  const end = Date.now() + 500
  while (Date.now() < end) {}
  console.log('--- 블로킹 종료 ---\n')
}, 3000)
