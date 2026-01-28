/**
 * 예제 2.2.1 CommonJS의 동적 require 패턴
 * 실행: node examples/part2/2-2/2-2-1-commonjs-require.js
 */
// examples/part2/2-2/2-2-1-commonjs-require.js
// CommonJS - 조건부 로딩
if (process.env.NODE_ENV === 'production') {
  const prodLogger = require('./2-2-1-commonjs-require-prod-logger.js')
  prodLogger.init()
} else {
  const devLogger = require('./2-2-1-commonjs-require-dev-logger.js')
  devLogger.init()
}

// CommonJS - 동적 경로
const moduleName = getModuleName()
const dynamicModule = require(`./plugins/${moduleName}`)

// CommonJS - try-catch 안에서
try {
  const optional = require('optional-dependency')
} catch (e) {
  console.log('optional-dependency not installed')
}
