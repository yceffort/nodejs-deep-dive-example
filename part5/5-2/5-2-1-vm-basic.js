/**
 * vm 모듈의 기본 API
 *
 * 실행: node examples/part5/5-2/5-2-1-vm-basic.js
 */
import vm from 'node:vm';

// 1) vm.runInNewContext: 새 컨텍스트를 만들어 코드 실행
const result = vm.runInNewContext('x + y', { x: 10, y: 20 });
console.log(result); // 30

// 2) vm.createContext + vm.runInContext: 컨텍스트를 재사용
const context = vm.createContext({ counter: 0 });
vm.runInContext('counter += 1', context);
vm.runInContext('counter += 1', context);
console.log(context.counter); // 2

// 3) vm.Script: 코드를 미리 컴파일해두고 반복 실행
const script = new vm.Script('value * 2');
const ctx1 = vm.createContext({ value: 5 });
const ctx2 = vm.createContext({ value: 100 });
console.log(script.runInContext(ctx1)); // 10
console.log(script.runInContext(ctx2)); // 200
