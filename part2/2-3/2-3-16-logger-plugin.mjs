/**
 * 예제 2.3.16 ESM과 CommonJS 플러그인 등록 - ESM 플러그인
 *
 * ESM에서 로거 플러그인을 등록한다.
 */

import { registerPlugin } from './2-3-15-plugin-registry.mjs'

registerPlugin('logger', {
  name: 'logger',
  execute(context) {
    console.log(`[LOG] ${context.message}`)
  }
})

console.log('[ESM] logger 플러그인 등록됨')
