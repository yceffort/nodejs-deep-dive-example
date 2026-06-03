/**
 * 예제 8.3.3: Self Time과 Total Time의 차이
 *
 * heavy()는 높은 Self Time을 가지고,
 * wrapper()는 Self Time ≈ 0이지만 Total Time은 heavy()와 동일하다.
 *
 * 실행: node --cpu-prof examples/part8/8-3/8-3-3-self-vs-total.js
 */

function heavy() {
  // 이 함수 자체가 CPU를 소비한다
  let sum = 0
  for (let i = 0; i < 1e8; i++) sum += i
  return sum
}

function wrapper() {
  // 이 함수 자체는 거의 아무 일도 하지 않는다
  // 단지 heavy()를 호출할 뿐이다
  return heavy()
}

wrapper()
