/**
 * 예제 2.2.14 ESM에서 디렉터리 인덱스 자동 해석 불가
 * 실행: node examples/part2/2-2/2-2-14-esm.mjs
 *
 * ⚠️ 이 파일은 개념을 설명하기 위한 의사코드다. node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ESM의 디렉터리 인덱스 비지원을 보여주는 의사코드
 */
// examples/part2/2-2/2-2-14-esm.mjs
// CommonJS - 디렉터리 import 시 index.js 자동 탐색
require('./2-2-14-esm-utils.cjs')           // -> ./utils/index.js 찾음 (성공)
require('./2-2-14-esm-components.cjs')      // -> ./components/index.js 찾음 (성공)

// ESM - 디렉터리 import 불가
import './2-2-14-esm-utils.cjs'             // ERR_MODULE_NOT_FOUND (실패)
import './utils/index.js'    // 명시해야 함 (성공)
