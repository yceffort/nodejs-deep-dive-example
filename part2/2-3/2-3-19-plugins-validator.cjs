/**
 * 예제 2.3.19 ESM과 CommonJS 플러그인 등록
 * 실행: node examples/part2/2-3/2-3-19-plugins-validator.cjs
 */
// plugins/validator.cjs (CommonJS 플러그인)
const { registerPlugin } = require('my-plugin-system')

registerPlugin('validator', {
  name: 'validator',
  execute(context) {
    if (!context.data) {
      throw new Error('데이터가 없습니다')
    }
  }
})