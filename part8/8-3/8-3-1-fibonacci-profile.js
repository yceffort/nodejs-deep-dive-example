/**
 * 예제 8.2.1: 프로파일링 대상 코드
 *
 * CPU 집약적 작업(재귀 피보나치)과 JSON 직렬화를 수행하는 코드.
 * --cpu-prof 플래그로 프로파일링하여 .cpuprofile 파일을 생성한다.
 *
 * 실행: node --cpu-prof --cpu-prof-dir=./profiles examples/part8/8-2/8-2-1-fibonacci-profile.js
 */

function fibonacci(n) {
  if (n <= 1) return n
  return fibonacci(n - 1) + fibonacci(n - 2)
}

function processData(data) {
  return JSON.stringify(data)
}

const result = fibonacci(40)
console.log(`fibonacci(40) = ${result}`)

const largeObject = {
  items: Array.from({ length: 100_000 }, (_, i) => ({
    id: i,
    value: `item-${i}`,
  })),
}
const json = processData(largeObject)
console.log(`JSON length: ${json.length}`)
