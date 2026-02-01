/**
 * 예제 2.3.10 ESM과 CommonJS에서 동시에 싱글톤 로드
 * 실행: node examples/part2/2-3/2-3-10-app.mjs
 */
// app.mjs (ESM 애플리케이션)
import { getInstance } from 'my-singleton'

const instance1 = getInstance()
console.log('ESM에서 가져온 인스턴스:', instance1.id)

// legacy 라이브러리를 동적으로 로드
const legacy = await import('./legacy-wrapper.cjs')
legacy.checkSingleton()