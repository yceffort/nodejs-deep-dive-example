/**
 * check phase 동작 확인 예제
 *
 * 실행: node examples/part1/1-3/1-3-2-check-phase.js
 */
// examples/part1/1-3/1-3-2-check-phase.js
import fs from 'fs'

fs.readFile(import.meta.filename, () => {
  // I/O 콜백 (poll phase)
  console.log('1. 파일 읽기 완료')

  setImmediate(() => {
    // check phase - poll 직후 실행
    console.log('2. setImmediate 실행')

    setImmediate(() => {
      console.log('A. 중첩 setImmediate')
    })
  })

  setTimeout(() => {
    // 다음 timers phase
    console.log('B. setTimeout 실행')
  }, 0)
})
