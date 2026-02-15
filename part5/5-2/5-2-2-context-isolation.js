/**
 * 컨텍스트 내부에서 호스트 전역 변수에 접근 불가
 *
 * 실행: node examples/part5/5-2/5-2-2-context-isolation.js
 */
import vm from 'node:vm';

globalThis.secret = '호스트의 비밀';

const result = vm.runInNewContext('typeof secret');

console.log(result);            // "undefined"
console.log(globalThis.secret); // "호스트의 비밀" (변경되지 않음)
