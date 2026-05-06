/**
 * 예제 8.5.5: subscribe 패턴 비교
 *
 * 실행: node examples/part8/8-5/8-5-5-subscribe-patterns.js
 */
import dc from 'node:diagnostics_channel'

function onMessage(message, name) {
  console.log(`[${name}]`, message)
}

dc.subscribe('app.request', onMessage)

const ch = dc.channel('app.request')
ch.subscribe(onMessage)

ch.publish({ url: '/users' })
