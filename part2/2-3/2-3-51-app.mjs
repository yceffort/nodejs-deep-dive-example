/**
 * 예제 2.3.51 애플리케이션에서 레지스트리 관리
 * 실행: node examples/part2/2-3/2-3-51-app.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 플러그인 레지스트리 관리 시연 (plugin-system 의존)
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