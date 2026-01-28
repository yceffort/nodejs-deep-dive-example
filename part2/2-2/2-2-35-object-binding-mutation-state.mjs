/**
 * 예제 2.2.35 객체 바인딩의 속성 변경
 * 실행: node examples/part2/2-2/2-2-35-object-binding-mutation-state.mjs
 */
// examples/part2/2-2/2-2-35-object-binding-mutation-state.mjs
// 2-2-35-object-binding-mutation-state.mjs
export const user = { name: 'Alice' }
export function updateName(newName) {
  user.name = newName
}
