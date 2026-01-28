/**
 * 예제 2.2.6 Top-Level Await와 비동기 모듈 로딩
 * 실행: node examples/part2/2-2/2-2-6-top-level-await-config-app.mjs
 */
// examples/part2/2-2/2-2-6-top-level-await-config-app.mjs
// 2-2-6-top-level-await-config-app.mjs
import { config } from './2-2-6-top-level-await-config.mjs'
// config.js의 fetch가 완료될 때까지 기다린 후 실행
console.log(config)
