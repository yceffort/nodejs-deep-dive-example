/**
 * 예제 2.3.7 ESM과 CommonJS에서 동시에 싱글톤 로드 - 메인 앱
 *
 * ESM에서 싱글톤을 로드하고, CommonJS 래퍼에서도 같은 싱글톤을 로드하면
 * 두 개의 독립된 인스턴스가 생성된다.
 *
 * 실행: node examples/part2/2-3/2-3-7-app.mjs
 */

import { getInstance } from './2-3-5-singleton.mjs'
import { createRequire } from 'module'

const instance1 = getInstance()
console.log('ESM에서 가져온 인스턴스:', instance1.id)

// CommonJS 래퍼를 동적으로 로드
const require = createRequire(import.meta.url)

// 참고: 실제로 Dual Package Hazard를 재현하려면
// 패키지가 exports 필드에서 require/import를 분리해야 함
// 이 예제에서는 개념만 설명

console.log('\n[참고] 실제 Dual Package Hazard는 패키지의 exports 설정에서')
console.log('require와 import가 서로 다른 파일을 가리킬 때 발생합니다.')
console.log('예: { "require": "./dist/index.cjs", "import": "./dist/index.mjs" }')
