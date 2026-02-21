/**
 * Lazy 디옵티마이제이션 예제
 *
 * --no-turbo-inlining 플래그로 인라인을 비활성화하여
 * f()가 change_o()의 내부를 파악하지 못하게 한다.
 * 이 상태에서 change_o()가 globalThis.o의 shape를 변경하면
 * f()에 lazy 디옵티마이제이션이 발생한다.
 *
 * 실행: node --no-turbo-inlining --trace-deopt examples/part1/1-1/1-1-12-lazy-deopt.js
 */

globalThis.o = { x: 1 };
globalThis.b = false;

function change_o() {
  if (globalThis.b) globalThis.o = { y: 1, x: 0 }; // 객체 shape 변경
}

function f() {
  change_o();
  return globalThis.o.x;
}

// 반복 호출로 f()와 change_o()를 자연스럽게 TurboFan 최적화 대상으로 만든다
function warmup() {
  for (let i = 0; i < 500_000; i++) {
    f();
  }
}
warmup();

// f가 최적화된 상태에서 b를 true로 변경
// f() 내부에서 change_o()가 globalThis.o의 shape를 변경
// f()가 스택에 있는 상태에서 property cell 의존성이 무효화됨 → lazy deopt
globalThis.b = true;
f();
