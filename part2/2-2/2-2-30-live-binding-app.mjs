/**
 * 예제 2.2.30 라이브 바인딩 동작
 * 실행: node examples/part2/2-2/2-2-30-live-binding-app.mjs
 */
// examples/part2/2-2/2-2-30-live-binding-app.mjs
// 2-2-30-live-binding-app.mjs
import { count, increment } from './2-2-30-live-binding-counter.mjs'

console.log(count)  // 0
increment()
console.log(count)  // 1 - 원본이 바뀌면 여기서도 바뀐 값이 보인다!
increment()
console.log(count)  // 2
