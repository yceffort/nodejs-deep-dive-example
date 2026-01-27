/**
 * 예제 1.4.22 console의 nextTick 출력 지연
 * 실행: node examples/part1/1-4/1-4-3-console-nexttick.js
 */
// examples/part1/1-4/1-4-3-console-nexttick.js
const buffer = []

function writeAsync(message) {
  buffer.push(message)
  if (buffer.length === 1) {
    process.nextTick(flush)
  }
}

function flush() {
  while (buffer.length > 0) {
    process.stdout.write(buffer.shift() + '\\n')
  }
}

writeAsync('first')
writeAsync('second')
console.log('동기 코드 완료')
