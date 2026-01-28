/**
 * 예제 2.2.24 중복 default export로 인한 SyntaxError
 * 실행: node examples/part2/2-2/2-2-24-default-export-syntaxerror.mjs
 */
// examples/part2/2-2/2-2-24-default-export-syntaxerror.mjs
export default function foo() {}
export default class Bar {}  // SyntaxError
