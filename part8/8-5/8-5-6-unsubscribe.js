/**
 * 예제 8.5.6: unsubscribe 반환값과 구독 해제
 *
 * 실행: node examples/part8/8-5/8-5-6-unsubscribe.js
 */
import dc from 'node:diagnostics_channel'

function onMessage(message) {
  console.log('수신:', message)
}

dc.subscribe('app.event', onMessage)
dc.channel('app.event').publish({ type: 'first' })

const removed = dc.unsubscribe('app.event', onMessage)
console.log('구독 해제:', removed)

dc.channel('app.event').publish({ type: 'second' })
