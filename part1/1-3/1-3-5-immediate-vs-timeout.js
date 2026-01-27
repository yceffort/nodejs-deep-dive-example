/**
 * 메인 모듈에서 setImmediate와 setTimeout 순서 비교 예제
 *
 * 실행: node examples/part1/1-3/1-3-5-immediate-vs-timeout.js
 */
// examples/part1/1-3/1-3-5-immediate-vs-timeout.js
// 메인 모듈에서 호출 - 순서 예측 불가
setTimeout(() => console.log('timeout'), 0)
setImmediate(() => console.log('immediate'))
