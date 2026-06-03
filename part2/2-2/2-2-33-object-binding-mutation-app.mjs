/**
 * 예제 2.2.33 객체 바인딩의 속성 변경
 * 실행: node examples/part2/2-2/2-2-33-object-binding-mutation-app.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo import한 객체 바인딩 재할당 시 TypeError 시연
 */
// examples/part2/2-2/2-2-33-object-binding-mutation-app.mjs
// 2-2-33-object-binding-mutation-app.mjs
import { user, updateName } from './2-2-33-object-binding-mutation-state.mjs'

console.log(user.name)  // 'Alice'

// ❌ 재할당 불가
user = { name: 'Bob' }  // TypeError

// ✅ 객체의 속성 변경은 가능 (const와 동일한 동작)
user.name = 'Bob'
console.log(user.name)  // 'Bob'

// ✅ 원본 모듈의 함수로 변경해도 반영됨
updateName('Charlie')
console.log(user.name)  // 'Charlie'
