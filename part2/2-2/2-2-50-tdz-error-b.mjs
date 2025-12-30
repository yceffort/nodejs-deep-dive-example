/**
 * 예제 2.2.50 함수 선언을 사용해도 TDZ 에러 발생 - b.mjs
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-50-tdz-error-main.mjs
 */

console.log('b.mjs 시작')
import { isDone as isADone } from './2-2-50-tdz-error-a.mjs'
export function isDone() { return done }
let done = false
console.log('b.mjs에서 isADone():', isADone())  // 여기서 a.mjs의 done 접근 -> TDZ 에러
done = true
console.log('b.mjs 완료')
