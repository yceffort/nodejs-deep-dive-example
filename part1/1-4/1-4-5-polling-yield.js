/**
 * 예제 1.4.37 폴링 시 이벤트 루프 양보
 * 실행: node examples/part1/1-4/1-4-5-polling-yield.js
 */
// examples/part1/1-4/1-4-5-polling-yield.js
function fetchFromServer() {
  return new Promise(resolve => setTimeout(resolve, 10))
}

function checkSomething() {
  return Promise.resolve()
}

// ❌ 문제가 되는 경우: 즉시 resolve되는 Promise로 폴링
async function pollForeverBad() {
  for (let i = 0; i < 3; i++) {
    await Promise.resolve()  // 즉시 완료 → 마이크로태스크만 생성
  }
}

// ✅ 문제없는 경우: 실제 I/O를 포함하는 폴링
async function pollForeverWithIO() {
  for (let i = 0; i < 3; i++) {
    await fetchFromServer()  // 실제 I/O → 이벤트 루프 순환
  }
}

// ✅ 안전한 방법: 명시적으로 이벤트 루프에 양보
async function pollForeverSafe() {
  for (let i = 0; i < 3; i++) {
    await checkSomething()
    await new Promise(r => setTimeout(r, 0))  // Timer Phase로 양보
  }
}

// 세 패턴을 순차 실행하여 비교
await pollForeverBad()
console.log('pollForeverBad 완료')
await pollForeverWithIO()
console.log('pollForeverWithIO 완료')
await pollForeverSafe()
console.log('pollForeverSafe 완료')
