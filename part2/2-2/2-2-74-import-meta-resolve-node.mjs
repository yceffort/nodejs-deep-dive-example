/**
 * 예제 2.2.74 import.meta.resolve() 기본 사용법
 * 실행: node examples/part2/2-2/2-2-74-import-meta-resolve-node.mjs
 */
// examples/part2/2-2/2-2-74-import-meta-resolve-node.mjs
// 2-2-74-import-meta-resolve-node.mjs
console.log(import.meta.resolve('./2-2-74-import-meta-resolve-node-utils.cjs'))
// 'file:///Users/dev/project/src/utils.js'

console.log(import.meta.resolve('lodash'))
// 'file:///Users/dev/project/node_modules/lodash/lodash.js'

console.log(import.meta.resolve('node:fs'))
// 'node:fs'
