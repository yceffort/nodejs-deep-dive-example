/**
 * 예제 8.4.11: AsyncResource.bind로 콜백 등록 시점의 컨텍스트 유지
 *
 * 실행: node examples/part8/8-4/8-4-11-run-in-async-scope.js
 */
import { AsyncLocalStorage, AsyncResource } from 'node:async_hooks'

const als = new AsyncLocalStorage()
const callbacks = []

als.run({ requestId: 'request-A' }, () => {
  const resource = new AsyncResource('LaterCallback')

  callbacks.push({
    raw() {
      console.log(`raw callback: ${als.getStore()?.requestId ?? 'none'}`)
    },
    bound: resource.bind(() => {
      console.log(`bound callback: ${als.getStore()?.requestId ?? 'none'}`)
      resource.emitDestroy()
    }),
  })
})

als.run({ requestId: 'request-B' }, () => {
  callbacks[0].raw()
  callbacks[0].bound()
})
