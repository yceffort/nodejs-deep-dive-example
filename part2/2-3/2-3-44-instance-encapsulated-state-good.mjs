/**
 * 예제 2.3.44 인스턴스에 캡슐화된 상태
 * 실행: node examples/part2/2-3/2-3-44-instance-encapsulated-state-good.mjs
 */
// ✅ 해결: 상태를 인스턴스에 캡슐화
export class ConfigManager {
  #config = {}

  set(key, value) {
    this.#config[key] = value
  }

  get(key) {
    return this.#config[key]
  }

  getAll() {
    return { ...this.#config }
  }
}

// 사용자가 인스턴스를 생성하고 관리
// const config = new ConfigManager()