/**
 * 예제 2.2.41 여러 모듈이 TLA 모듈을 import
 * 실행: node examples/part2/2-2/2-2-41-tla-import-app.mjs
 */
// examples/part2/2-2/2-2-41-tla-import-b.mjs
// 2-2-41-tla-import-b.mjs
import { config } from './2-2-41-tla-import-app-config.mjs'
console.log('b.js:', config)
