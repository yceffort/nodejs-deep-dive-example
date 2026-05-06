/**
 * dns.lookup()과 dns.resolve4()의 반환 형태를 비교한다.
 *
 * 실행:
 *   node examples/part4/4-4/4-4-1-lookup-vs-resolve.js
 */
import dns from 'node:dns'

const hostname = 'nodejs.org'

dns.lookup(hostname, (err, address, family) => {
  if (err) return console.error('lookup 에러:', err.message)
  console.log(`lookup 결과: ${address} (IPv${family})`)
})

dns.resolve4(hostname, (err, addresses) => {
  if (err) return console.error('resolve4 에러:', err.message)
  console.log(`resolve4 결과: ${addresses.join(', ')}`)
})
