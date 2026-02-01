/**
 * 예제 2.3.51 애플리케이션에서 레지스트리 관리
 * 실행: node examples/part2/2-3/2-3-51-app.mjs
 */
// app.mjs
import { createPluginRegistry } from 'plugin-system'

export const registry = createPluginRegistry()

// 플러그인 등록
registry.register('logger', { execute: (ctx) => console.log(ctx) })
registry.register('validator', { execute: (ctx) => { /* ... */ } })

// 다른 모듈에서 사용
// import { registry } from './app.mjs'
// registry.executeHooks('beforeRequest', context)