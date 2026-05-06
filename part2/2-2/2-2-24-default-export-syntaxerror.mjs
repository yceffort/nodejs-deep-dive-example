/**
 * 예제 2.2.24 중복 default export로 인한 SyntaxError
 * 실행: node examples/part2/2-2/2-2-24-default-export-syntaxerror.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo 중복 default export로 인한 SyntaxError 시연
 */
// examples/part2/2-2/2-2-24-default-export-syntaxerror.mjs
export default function foo() {}
export default class Bar {}  // SyntaxError
