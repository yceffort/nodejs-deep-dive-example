/**
 * 예제 2.2.34 모듈 평가 순서 확인
 * 실행: node examples/part2/2-2/2-2-34-evaluation-order-helper-app.mjs
 */
// examples/part2/2-2/2-2-34-evaluation-order-helper-app.mjs
// 2-2-34-evaluation-order-helper-app.mjs
console.log('app.js 평가 시작')
import { log } from './2-2-34-evaluation-order-helper-utils.mjs'
console.log('app.js 평가 완료')
log('Hello')
