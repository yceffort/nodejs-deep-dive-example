/**
 * 예제 2.2.45 모듈 평가 캐싱
 * 실행: node examples/part2/2-2/2-2-45-evaluation-cache-app.mjs
 */
// examples/part2/2-2/2-2-45-evaluation-cache-a.mjs
// 2-2-45-evaluation-cache-a.mjs
import { count, increment } from './2-2-45-evaluation-cache-counter.mjs'
increment()
console.log('a.js:', count)
