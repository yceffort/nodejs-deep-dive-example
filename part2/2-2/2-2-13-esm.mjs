/**
 * 예제 2.2.13 ESM의 명시적 확장자 요구
 * 실행: node examples/part2/2-2/2-2-13-esm.mjs
 */
// examples/part2/2-2/2-2-13-esm.mjs
// CommonJS - 확장자 생략 가능
const utils = require('./2-2-13-esm-utils.js')        // ./utils.js를 찾음
const config = require('./2-2-13-esm-config.js')      // ./config.json 또는 ./config/index.js를 찾음

// ESM - 확장자 필수
import utils from './2-2-13-esm-utils.js'          // 확장자 필수
import config from './2-2-13-esm-config.json' with { type: 'json' }  // JSON은 import 속성 필요
