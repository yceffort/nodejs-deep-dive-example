/**
 * 예제 2.2.23 중복 export로 인한 SyntaxError
 * 실행: node examples/part2/2-2/2-2-23-export-syntaxerror.mjs
 */
// examples/part2/2-2/2-2-23-export-syntaxerror.mjs
export const value = 1
export const value = 2  // SyntaxError: Duplicate export
