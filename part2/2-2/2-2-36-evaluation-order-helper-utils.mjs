/**
 * 예제 2.2.36 모듈 평가 순서 확인
 * 실행: node examples/part2/2-2/2-2-36-evaluation-order-helper-app.mjs
 */
// examples/part2/2-2/2-2-36-evaluation-order-helper-utils.mjs
// 2-2-36-evaluation-order-helper-utils.mjs
console.log('utils.js 평가 시작')
import { format } from './2-2-36-evaluation-order-helper.mjs'
console.log('utils.js 평가 완료')
export const log = (msg) => console.log(format(msg))
