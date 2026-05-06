/**
 * 예제 8.5.3: channel()의 이름 기반 싱글턴 동작
 *
 * 실행: node examples/part8/8-5/8-5-3-channel-singleton.js
 */
import dc from 'node:diagnostics_channel'

const ch1 = dc.channel('my.channel')
const ch2 = dc.channel('my.channel')

console.log(ch1 === ch2)
