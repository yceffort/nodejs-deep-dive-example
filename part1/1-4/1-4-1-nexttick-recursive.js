// examples/part1/1-4/1-4-1-nexttick-recursive.js
let count = 0

function recursiveNextTick() {
  if (count < 3) {
    count++
    console.log(`nextTick ${count}`)
    process.nextTick(recursiveNextTick)
  }
}

process.nextTick(recursiveNextTick)
setImmediate(() => console.log('setImmediate'))

console.log('시작')
