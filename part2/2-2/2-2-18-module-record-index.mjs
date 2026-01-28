/**
 * 예제 2.2.18 Module Record 분석 대상 모듈
 * 실행: node examples/part2/2-2/2-2-18-module-record-index.mjs
 */
// examples/part2/2-2/2-2-18-module-record-index.mjs
// 2-2-18-module-record-index.mjs
import { readFile } from 'node:fs/promises'
import config from './2-2-18-module-record-index-config.mjs'

export function loadData() {
  return readFile(config.path)
}

export { config as appConfig }
export * from './2-2-18-module-record-index-utils.mjs'
