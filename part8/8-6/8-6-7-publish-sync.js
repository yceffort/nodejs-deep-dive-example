/**
 * 예제 8.5.7: publish()의 동기 호출 순서
 *
 * 실행: node examples/part8/8-5/8-5-7-publish-sync.js
 */
import dc from 'node:diagnostics_channel'

dc.subscribe('order', (msg) => console.log('구독자 A:', msg.step))
dc.subscribe('order', (msg) => console.log('구독자 B:', msg.step))

console.log('publish 전')
dc.channel('order').publish({ step: 1 })
console.log('publish 후')
