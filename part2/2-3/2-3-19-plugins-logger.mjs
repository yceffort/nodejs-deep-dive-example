/**
 * 예제 2.3.19 ESM과 CommonJS 플러그인 등록
 * 실행: node examples/part2/2-3/2-3-19-plugins-logger.mjs
 */
// plugins/logger.mjs (ESM 플러그인)
import { registerPlugin } from 'my-plugin-system'

registerPlugin('logger', {
  name: 'logger',
  execute(context) {
    console.log(`[LOG] ${context.message}`)
  }
})