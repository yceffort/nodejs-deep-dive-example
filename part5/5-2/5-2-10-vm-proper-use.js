/**
 * vm 모듈의 올바른 사용 사례: REPL 스타일 컨텍스트 재사용
 *
 * 실행: node examples/part5/5-2/5-2-10-vm-proper-use.js
 */
import vm from 'node:vm';

// REPL과 유사하게, 컨텍스트를 생성하고 여러 줄의 코드를 순차 실행한다
// 각 코드 조각이 이전 실행 결과를 기억하는 대화형 환경이 된다
const context = vm.createContext({
  console,  // 출력을 위해 호스트의 console을 전달
});

// 사용자의 첫 번째 입력: 변수 선언
vm.runInContext('var x = 10;', context);

// 사용자의 두 번째 입력: 이전 변수를 참조
vm.runInContext('var y = x * 2;', context);

// 사용자의 세 번째 입력: 함수 정의
vm.runInContext('function add(a, b) { return a + b; }', context);

// 사용자의 네 번째 입력: 이전에 정의한 변수와 함수를 조합
const result = vm.runInContext('add(x, y)', context);
console.log('결과:', result); // 결과: 30

// 컨텍스트 객체에 누적된 전역 상태를 확인할 수 있다
console.log('컨텍스트 상태:', { x: context.x, y: context.y }); // { x: 10, y: 20 }

// 호스트의 전역 상태는 전혀 오염되지 않는다
console.log('호스트에 x 존재?', 'x' in globalThis); // false
