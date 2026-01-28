/**
 * 예제 2.2.14 ESM에서 디렉터리 인덱스 자동 해석 불가
 * 실행: node examples/part2/2-2/2-2-14-esm.mjs
 */
// examples/part2/2-2/2-2-14-esm.mjs
// CommonJS - 디렉터리 import 시 index.js 자동 탐색
require('./2-2-14-esm-utils.js')           // -> ./utils/index.js 찾음 (성공)
require('./2-2-14-esm-components.js')      // -> ./components/index.js 찾음 (성공)

// ESM - 디렉터리 import 불가
import './2-2-14-esm-utils.js'             // ERR_MODULE_NOT_FOUND (실패)
import './utils/index.js'    // 명시해야 함 (성공)
