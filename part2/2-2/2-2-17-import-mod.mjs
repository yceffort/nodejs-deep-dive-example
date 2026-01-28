/**
 * 예제 2.2.17 의존 파일
 * 실행: node examples/part2/2-2/2-2-17-import.mjs
 */
// examples/part2/2-2/2-2-17-import-mod.mjs
export const [key] = '[key]'
export const a = 'a'
const api = {
  [key],
  a,
  name: 'default' ,
  init() {},
}
export default api
