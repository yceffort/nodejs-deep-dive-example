/**
 * timer.unref로 종료 허용 예제
 *
 * 실행: node examples/part1/1-3/1-3-4-unref.js
 */
// examples/part1/1-3/1-3-4-unref.js
const timer = setTimeout(() => {
  console.log('이 메시지는 출력되지 않음')
}, 1000000)

timer.unref() // 이 타이머는 프로세스를 살려두지 않음

console.log('스크립트 종료')
// 다른 활성 핸들이 없으므로 즉시 종료
