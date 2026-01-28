/**
 * 예제 2.2.16 다양한 import/export 문
 * 실행: node examples/part2/2-2/2-2-16-import-export-math.mjs
 */
// examples/part2/2-2/2-2-16-import-export-math.mjs
// 2-2-16-import-export-math.mjs
import { helper } from './2-2-16-import-export-math-helper.mjs'
import * as utils from './2-2-16-import-export-math-utils.mjs'
import defaultExport from './2-2-16-import-export-math-default.mjs'

export const PI = 3.14159
export function add(a, b) { return a + b }
export { helper as mathHelper }
export default class Calculator {}
