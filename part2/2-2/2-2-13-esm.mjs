/**
 * 예제 2.2.13 ESM의 명시적 확장자 요구
 * 실행: node examples/part2/2-2/2-2-13-esm.mjs
 *
 * ⚠️ 이 파일은 개념을 설명하기 위한 의사코드다. node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo CJS와 ESM의 차이를 한 화면에서 비교하는 의사코드
 */
// examples/part2/2-2/2-2-13-esm.mjs
// CommonJS - 확장자 생략 가능
const utils = require('./2-2-13-esm-utils.cjs')        // ./utils.js를 찾음
const config = require('./2-2-13-esm-config.cjs')      // ./config.json 또는 ./config/index.js를 찾음

// ESM - 확장자 필수
import utils from './2-2-13-esm-utils.cjs'          // 확장자 필수
import config from './2-2-13-esm-config.json' with { type: 'json' }  // JSON은 import 속성 필요
