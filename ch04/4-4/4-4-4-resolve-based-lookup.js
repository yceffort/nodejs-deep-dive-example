/**
 * http.get()에 dns.resolve4() 기반 lookup 함수를 주입한다.
 *
 * 실행:
 *   node examples/ch04/4-4/4-4-4-resolve-based-lookup.js
 */
import http from 'node:http'
import dns from 'node:dns'

function resolveBasedLookup(hostname, options, callback) {
  dns.resolve4(hostname, (err, addresses) => {
    if (err) return callback(err)

    const address = addresses[Math.floor(Math.random() * addresses.length)]
    // all: true로 호출되면 목록 형식으로 돌려준다
    if (options.all) return callback(null, [{ address, family: 4 }])
    callback(null, address, 4)
  })
}

http.get(
  {
    hostname: 'nodejs.org',
    path: '/',
    lookup: resolveBasedLookup,
  },
  (res) => {
    console.log(`상태 코드: ${res.statusCode}`)
    res.resume()
    res.on('end', () => console.log('요청 완료'))
  },
)
