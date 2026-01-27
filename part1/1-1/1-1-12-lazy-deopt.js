/**
 * Lazy 디옵티마이제이션 예제
 * V8 공식 테스트 케이스(deopt-lazy-shape-mutation.js) 기반
 *
 * 실행: node --allow-natives-syntax --trace-deopt examples/part1/1-1/1-1-12-lazy-deopt.js
 *
 * 주의: % 앞에 세미콜론이 없으면 JavaScript가 모듈로(%) 연산자로 해석한다.
 * 예: f() 다음 줄에 %Func()가 오면 f() % Func()로 파싱됨
 */

globalThis.b = false;

function change_o() {
  if (globalThis.b) globalThis.o = { y: 1, x: 0 }; // 객체 shape 변경
}
%NeverOptimizeFunction(change_o);

globalThis.o = { x: 1 };

function f() {
  change_o();
  return globalThis.o.x;
}

%PrepareFunctionForOptimization(f);
f();
f();
%OptimizeFunctionOnNextCall(f);

// f가 최적화된 상태에서 b를 true로 변경
// f() 내부에서 change_o()가 globalThis.o의 shape를 변경
// f()가 스택에 있는 상태에서 property cell 의존성이 무효화됨 → lazy deopt
globalThis.b = true;
f();
