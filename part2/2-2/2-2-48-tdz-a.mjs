/**
 * 예제 2.2.48 함수 선언을 사용해도 TDZ 에러 발생
 * 실행: node examples/part2/2-2/2-2-48-tdz-main.mjs
 */
// examples/part2/2-2/2-2-48-tdz-a.mjs
// 2-2-48-tdz-a.mjs
console.log('a.js 시작')
import { isDone as isBDone } from './2-2-48-tdz-b.mjs'
export function isDone() { return done }  // 함수는 호이스팅됨
let done = false  // 하지만 done은 여전히 TDZ 적용
console.log('a.js에서 isBDone():', isBDone())
done = true
console.log('a.js 완료')
