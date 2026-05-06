/**
 * 예제 8.5.8: publish()의 구독자 예외 격리
 *
 * 실행: node examples/part8/8-5/8-5-8-publish-error-isolation.js
 */
import dc from 'node:diagnostics_channel'

process.on('uncaughtException', (err) => {
  console.log('uncaughtException:', err.message)
})

dc.subscribe('resilient', () => {
  throw new Error('구독자 A 실패')
})
dc.subscribe('resilient', (msg) => console.log('구독자 B:', msg.ok))

dc.channel('resilient').publish({ ok: true })
console.log('publish 반환됨')
