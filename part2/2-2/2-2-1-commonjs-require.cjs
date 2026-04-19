/**
 * 예제 2.2.1 CommonJS의 동적 require 패턴
 * 실행: node examples/part2/2-2/2-2-1-commonjs-require.cjs
 */
// examples/part2/2-2/2-2-1-commonjs-require.cjs
// CommonJS - 조건부 로딩
if (process.env.NODE_ENV === 'production') {
  const prodLogger = require('./2-2-1-commonjs-require-prod-logger.cjs')
  prodLogger.init()
} else {
  const devLogger = require('./2-2-1-commonjs-require-dev-logger.cjs')
  devLogger.init()
}

// CommonJS - 동적 경로 (런타임에 결정된 문자열로 모듈 경로 조립)
const getModuleName = () => 'dev-logger' // 실무에서는 설정/환경변수로부터 결정한다.
const moduleName = getModuleName()
const dynamicModule = require(`./2-2-1-commonjs-require-${moduleName}.cjs`)
dynamicModule.init()

// CommonJS - try-catch 안에서 (선택적 의존성 패턴)
try {
  const optional = require('optional-dependency')
  optional.use()
} catch (e) {
  console.log('optional-dependency not installed')
}
