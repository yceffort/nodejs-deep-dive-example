/**
 * 6-3-3-serialization.js의 자식 프로세스
 *
 * 부모로부터 수신한 데이터의 타입을 출력하여
 * JSON과 advanced 직렬화의 타입 보존 차이를 보여준다.
 */
process.on('message', ({ mode, data }) => {
  console.log(`[${mode}]`)
  console.log(`  date: ${data.date?.constructor?.name}`)
  console.log(`  map:  ${data.map?.constructor?.name}`)
  console.log(`  set:  ${data.set?.constructor?.name}`)
  process.disconnect()
})
