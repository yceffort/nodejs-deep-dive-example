/**
 * 예제 2.1.5 진입점 모듈 로드 과정 (단순화)
 * 실행: node examples/part2/2-1/2-1-5-run-main.js
 */
// examples/part2/2-1/2-1-5-run-main.js
const Module = {}
Module._load = () => {}

// lib/internal/modules/cjs/loader.js (단순화)
Module.runMain = function(main) {
  Module._load(main, null, /* isMain */ true);
};
