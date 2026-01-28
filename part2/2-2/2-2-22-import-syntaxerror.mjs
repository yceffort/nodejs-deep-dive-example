/**
 * 예제 2.2.22 조건부 import로 인한 SyntaxError
 * 실행: node examples/part2/2-2/2-2-22-import-syntaxerror.mjs
 */
// examples/part2/2-2/2-2-22-import-syntaxerror.mjs
// 조건부 import
if (process.env.NODE_ENV === 'production') {
  import logger from './2-2-22-import-syntaxerror-prod-logger.mjs'  // SyntaxError
}
