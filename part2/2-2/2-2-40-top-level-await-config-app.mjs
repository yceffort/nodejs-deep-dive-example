/**
 * 예제 2.2.40 Top-Level Await 사용
 * 실행: node examples/part2/2-2/2-2-40-top-level-await-config-app.mjs
 */
// examples/part2/2-2/2-2-40-top-level-await-config-app.mjs
// 2-2-40-top-level-await-config-app.mjs
console.log('app.js 평가 시작')
import { config } from './2-2-40-top-level-await-config.mjs'
console.log('app.js 평가 완료')
console.log(config)
