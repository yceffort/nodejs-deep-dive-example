/**
 * 동적 타입과 객체 속성 변경 예제
 *
 * 실행: node examples/part1/1-1/1-1-1-dynamic-typing.js
 */
let value = 42 // 숫자
value = 'hello' // 이제 문자열
value = { x: 1 } // 이제 객체

const obj = {}
obj.name = 'Alice' // 동적으로 속성 추가
delete obj.name // 속성 삭제도 가능
