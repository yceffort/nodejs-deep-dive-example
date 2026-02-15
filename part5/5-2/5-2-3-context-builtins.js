/**
 * V8 컨텍스트의 빌트인과 Node.js 전역 객체
 *
 * 실행: node examples/part5/5-2/5-2-3-context-builtins.js
 */
import vm from 'node:vm';

const context = vm.createContext({});

// ECMAScript 빌트인은 존재한다
console.log(vm.runInContext('typeof Object', context));  // "function"
console.log(vm.runInContext('typeof Array', context));   // "function"
console.log(vm.runInContext('typeof Promise', context)); // "function"

// Node.js 전역 객체는 존재하지 않는다
console.log(vm.runInContext('typeof process', context)); // "undefined"
console.log(vm.runInContext('typeof require', context)); // "undefined"
console.log(vm.runInContext('typeof Buffer', context));  // "undefined"

// 컨텍스트의 Function과 호스트의 Function은 서로 다른 객체다
const contextFunction = vm.runInContext('Function', context);
console.log(contextFunction === Function); // false
