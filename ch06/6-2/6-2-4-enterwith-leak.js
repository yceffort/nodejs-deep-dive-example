/**
 * @description enterWith()가 EventEmitter와 결합될 때 컨텍스트가 누출되는 문제를 보여준다
 * @execution node 6-2-4-enterwith-leak.js
 * @expected
 *   emit 전: undefined
 *   핸들러 A: req-A
 *   핸들러 B: req-A
 *   emit 후: req-A
 */
import { AsyncLocalStorage } from 'node:async_hooks'
import { EventEmitter } from 'node:events'

const als = new AsyncLocalStorage()
const emitter = new EventEmitter()

// 핸들러 A: enterWith로 컨텍스트 설정
emitter.on('request', () => {
  als.enterWith({ requestId: 'req-A' })
  console.log('핸들러 A:', als.getStore()?.requestId) // 'req-A'
})

// 핸들러 B: 컨텍스트를 설정하지 않았는데...
emitter.on('request', () => {
  console.log('핸들러 B:', als.getStore()?.requestId) // 'req-A' (!!)
})

console.log('emit 전:', als.getStore()) // undefined
emitter.emit('request')
console.log('emit 후:', als.getStore()?.requestId) // 'req-A' (!!)
