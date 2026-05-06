/**
 * crypto.pbkdf2()가 libuv 스레드풀을 점유할 때 dns.lookup()이 지연되는지 측정한다.
 *
 * 실행:
 *   node examples/part4/4-4/4-4-3-threadpool-contention.js
 */
import dns from 'node:dns'
import crypto from 'node:crypto'
import { performance } from 'node:perf_hooks'

function measureLookup(label) {
  return new Promise((resolve) => {
    const start = performance.now()
    dns.lookup('nodejs.org', (err) => {
      const elapsed = performance.now() - start
      if (err) {
        console.error(`[${label}] dns.lookup 에러: ${err.message}`)
      } else {
        console.log(`[${label}] dns.lookup: ${elapsed.toFixed(2)}ms`)
      }
      resolve()
    })
  })
}

async function main() {
  await measureLookup('정상')

  const heavyTasks = []
  for (let i = 0; i < 4; i++) {
    heavyTasks.push(
      new Promise((resolve) => {
        crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => resolve())
      }),
    )
  }

  const blockedLookup = measureLookup('병목')
  await Promise.all(heavyTasks)
  await blockedLookup
}

await main()
