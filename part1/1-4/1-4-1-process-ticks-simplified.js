/**
 * 예제 1.4.3 processTicksAndRejections 동작 축약
 * 실행: node examples/part1/1-4/1-4-1-process-ticks-simplified.js
 */
// examples/part1/1-4/1-4-1-process-ticks-simplified.js
const nextTickQueue = []
const microtaskQueue = []

function nextTick(callback, ...args) {
  nextTickQueue.push({ callback, args })
}

function queueMicrotaskSim(callback) {
  microtaskQueue.push(callback)
}

function runMicrotasks() {
  while (microtaskQueue.length > 0) {
    microtaskQueue.shift()()
  }
}

function processTicksAndRejections() {
  do {
    // 1단계: nextTick Queue 완전히 비우기
    while (nextTickQueue.length > 0) {
      const tock = nextTickQueue.shift()
      tock.callback(...tock.args)
    }

    // 2단계: Microtask Queue 비우기
    runMicrotasks()

  // 3단계: 새로 추가된 콜백이 있으면 반복
  } while (nextTickQueue.length > 0)
}

nextTick(() => {
  console.log('nextTick 1')
  queueMicrotaskSim(() => console.log('microtask A'))
  nextTick(() => console.log('nextTick 2'))
})

queueMicrotaskSim(() => console.log('microtask B'))
processTicksAndRejections()
