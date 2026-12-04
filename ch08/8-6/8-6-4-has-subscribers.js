/**
 * 예제 8.5.4: hasSubscribers 확인
 *
 * 실행: node examples/ch08/8-5/8-5-4-has-subscribers.js
 */
import dc from 'node:diagnostics_channel'

const ch = dc.channel('my.channel')
console.log(ch.hasSubscribers)

dc.subscribe('my.channel', () => {})
console.log(ch.hasSubscribers)
