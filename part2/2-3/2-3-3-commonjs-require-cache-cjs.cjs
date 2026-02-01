/**
 * 예제 2.3.3 CommonJS의 require.cache
 * 실행: node examples/part2/2-3/2-3-3-commonjs-require-cache-cjs.cjs
 */
// CommonJS 캐시 확인
const express = require('express')
console.log(require.cache[require.resolve('express')])
// Module { id: '/path/to/node_modules/express/index.js', ... }