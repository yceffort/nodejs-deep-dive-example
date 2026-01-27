/**
 * Rest 파라미터가 배열 할당을 유발하는 예제
 *
 * 실행: node examples/part1/1-1/1-1-6-rest-parameters.js
 */
function max(...args) {
  let result = -Infinity
  for (const x of args) {
    if (x > result) result = x
  }
  return result
}

max(1, 2, 3)
