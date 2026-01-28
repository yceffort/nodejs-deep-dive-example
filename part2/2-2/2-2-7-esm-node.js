/**
 * 예제 2.2.7 ESM 로더의 비동기 구조 (개념적 표현)
 * 실행: node examples/part2/2-2/2-2-7-esm-node.js
 */
// examples/part2/2-2/2-2-7-esm-node.js
// 2-2-7-esm-node.js
class ModuleLoader {
  async import(specifier, parentURL) {
    const resolved = await this.resolve(specifier, parentURL)
    const module = await this.load(resolved)
    await module.link()
    await module.evaluate()
    return module.namespace
  }
}
