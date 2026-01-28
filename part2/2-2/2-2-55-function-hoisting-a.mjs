/**
 * 예제 2.2.55 함수 선언의 호이스팅
 * 실행: node examples/part2/2-2/2-2-55-function-hoisting-a.mjs
 */
// examples/part2/2-2/2-2-55-function-hoisting-a.mjs
// 2-2-55-function-hoisting-a.mjs
import { getGreeting } from './2-2-55-function-hoisting-b.mjs'
console.log(getGreeting())  // 정상 동작

export function greet() {
  return 'Hello from A'
}
