/**
 * 예제 2.1.27 Module 인스턴스의 속성
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-27-cache-structure.js
 */

console.log('=== require.cache 구조 확인 ===\n')

// 다른 모듈을 require하여 캐시에 추가
const path = require('path')

console.log('=== 현재 모듈 캐시 키 목록 ===')
const cacheKeys = Object.keys(require.cache)
console.log(`총 ${cacheKeys.length}개의 모듈이 캐시됨\n`)

// 현재 모듈의 캐시 항목 확인
const thisModule = require.cache[__filename]

console.log('=== 현재 모듈(Module 인스턴스)의 속성 ===')
console.log('id:', thisModule.id)
console.log('filename:', thisModule.filename)
console.log('loaded:', thisModule.loaded)
console.log('parent:', thisModule.parent?.filename || null)
console.log('children count:', thisModule.children.length)
console.log('exports:', thisModule.exports)
console.log('paths:', thisModule.paths.slice(0, 3), '...')

console.log('\n=== 캐시 키는 절대 경로 ===')
console.log('상대 경로 require 시에도 내부적으로 절대 경로로 변환됨')
