/**
 * 예제 2.3.3 CommonJS의 require.cache
 * 실행: node examples/part2/2-3/2-3-3-commonjs-require-cache-cjs.cjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo require.cache 시연 (express 의존)
 */
// CommonJS 캐시 확인
const express = require('express')
console.log(require.cache[require.resolve('express')])
// Module { id: '/path/to/node_modules/express/index.js', ... }