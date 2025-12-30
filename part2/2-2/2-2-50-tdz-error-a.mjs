/**
 * 예제 2.2.50 함수 선언을 사용해도 TDZ 에러 발생 - a.mjs
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-50-tdz-error-main.mjs
 *
 * 예상 출력:
 *   b.mjs 시작
 *   ReferenceError: Cannot access 'done' before initialization
 */

console.log('a.mjs 시작')
import { isDone as isBDone } from './2-2-50-tdz-error-b.mjs'
export function isDone() { return done }  // 함수는 호이스팅됨
let done = false  // 하지만 done은 여전히 TDZ 적용
console.log('a.mjs에서 isBDone():', isBDone())
done = true
console.log('a.mjs 완료')
