/**
 * dns.resolve4({ ttl: true }) 결과를 이용해 TTL 기반 lookup 캐시를 구현한다.
 *
 * 실행:
 *   node examples/ch04/4-4/4-4-5-ttl-dns-cache.js
 */
import dns from 'node:dns'
import http from 'node:http'

const cache = new Map()

function cachedLookup(hostname, options, callback) {
  // all: true로 호출되면 목록 형식으로 돌려준다
  const done = (addr) => {
    if (options.all) return callback(null, [{ address: addr, family: 4 }])
    callback(null, addr, 4)
  }
  const now = Date.now()
  const cached = cache.get(hostname)

  if (cached && cached.expiry > now) {
    const addr = cached.addresses[Math.floor(Math.random() * cached.addresses.length)]
    return process.nextTick(() => done(addr))
  }

  dns.resolve4(hostname, { ttl: true }, (err, records) => {
    if (err) return callback(err)
    if (records.length === 0) {
      return callback(new Error(`A 레코드가 없음: ${hostname}`))
    }

    const minTtl = Math.max(1, Math.min(...records.map((r) => r.ttl)))
    const addresses = records.map((r) => r.address)

    cache.set(hostname, {
      addresses,
      expiry: now + minTtl * 1000,
    })

    const addr = addresses[Math.floor(Math.random() * addresses.length)]
    done(addr)
  })
}

http.get({ hostname: 'nodejs.org', path: '/', lookup: cachedLookup }, (res) => {
  console.log(`상태 코드: ${res.statusCode}`)
  res.resume()
})
