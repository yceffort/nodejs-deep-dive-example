/**
 * 예제 2.2.29 쿼리 스트링에 따른 별도 인스턴스화
 * 실행: node examples/part2/2-2/2-2-29-querystring-instantiation.mjs
 *
 * @demo 쿼리스트링에 따른 별도 인스턴스화를 보여주는 실행 예제
 */
// examples/part2/2-2/2-2-29-querystring-instantiation.mjs
import a from './2-2-29-querystring-instantiation-mod.mjs'
import b from './2-2-29-querystring-instantiation-mod.mjs?v=1'
import c from './2-2-29-querystring-instantiation-mod.mjs?v=2'

// a, b, c는 모두 다른 모듈 인스턴스!
console.log(a === b)  // false
