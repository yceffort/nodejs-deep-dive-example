/**
 * 예제 2.2.55 함수 선언의 호이스팅
 * 실행: node examples/part2/2-2/2-2-55-function-hoisting-a.mjs
 */
// examples/part2/2-2/2-2-55-function-hoisting-b.mjs
// 2-2-55-function-hoisting-b.mjs
import { greet } from './2-2-55-function-hoisting-a.mjs'

export function getGreeting() {
  return greet()  // 함수 선언은 호이스팅됨
}
