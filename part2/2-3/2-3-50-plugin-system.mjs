/**
 * 예제 2.3.50 플러그인 레지스트리 팩토리
 * 실행: node examples/part2/2-3/2-3-50-plugin-system.mjs
 */
// plugin-system.mjs
export function createPluginRegistry() {
  const plugins = new Map()
  const hooks = new Map()

  return {
    register(name, plugin) {
      plugins.set(name, plugin)
    },
    get(name) {
      return plugins.get(name)
    },
    getAll() {
      return [...plugins.values()]
    },
    addHook(event, handler) {
      if (!hooks.has(event)) hooks.set(event, [])
      hooks.get(event).push(handler)
    },
    executeHooks(event, context) {
      const handlers = hooks.get(event) || []
      for (const handler of handlers) {
        handler(context)
      }
    }
  }
}