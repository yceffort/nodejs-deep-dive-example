/**
 * 예제 2.2.8 의존 파일
 * 실행: node examples/part2/2-2/2-2-8-commonjs-esm-require.cjs
 */
// examples/part2/2-2/2-2-8-commonjs-esm-require-async-module.mjs
const config = await Promise.resolve({ mode: 'async-esm' })

export { config }
