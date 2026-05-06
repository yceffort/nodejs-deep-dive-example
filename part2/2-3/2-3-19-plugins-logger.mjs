/**
 * 예제 2.3.19 ESM과 CommonJS 플러그인 등록
 * 실행: node examples/part2/2-3/2-3-19-plugins-logger.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 플러그인 등록 시연 (외부 패키지 my-plugin-system 의존)
 */
// plugins/logger.mjs (ESM 플러그인)
import { registerPlugin } from 'my-plugin-system'

registerPlugin('logger', {
  name: 'logger',
  execute(context) {
    console.log(`[LOG] ${context.message}`)
  }
})