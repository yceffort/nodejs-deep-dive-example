/**
 * 예제 2.2.50 함수 선언을 사용해도 TDZ 에러 발생
 * 실행: node examples/part2/2-2/2-2-50-tdz-main.mjs
 */
// examples/part2/2-2/2-2-50-tdz-b.mjs
// 2-2-50-tdz-b.mjs
console.log('b.js 시작')
import { isDone as isADone } from './2-2-50-tdz-a.mjs'
export function isDone() { return done }
let done = false
console.log('b.js에서 isADone():', isADone())  // 여기서 a.js의 done 접근
done = true
console.log('b.js 완료')
