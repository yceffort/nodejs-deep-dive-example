/**
 * 예제 2.3.43 모듈 수준 상태 (Dual Package Hazard 발생)
 * 실행: node examples/part2/2-3/2-3-43-module-level-state-dual-package-hazard-bad.mjs
 */
// ❌ 문제: 모듈 수준 상태
let config = null

export function setConfig(newConfig) {
  config = newConfig
}

export function getConfig() {
  return config
}