/**
 * DNS 에러 코드별로 재시도 여부를 분기한다.
 *
 * 실행:
 *   node examples/part4/4-4/4-4-6-dns-error-handling.js
 */
import dns from 'node:dns'

function lookupWithRetry(hostname, retries = 2) {
  return new Promise((resolve, reject) => {
    dns.lookup(hostname, (err, address) => {
      if (!err) return resolve(address)

      switch (err.code) {
        case 'ENOTFOUND':
          reject(new Error(`도메인을 찾을 수 없음: ${hostname}`))
          break
        case 'EAI_AGAIN':
          if (retries > 0) {
            console.log(`DNS 일시 장애, 재시도 (남은 횟수: ${retries})`)
            setTimeout(() => {
              lookupWithRetry(hostname, retries - 1)
                .then(resolve)
                .catch(reject)
            }, 1000)
          } else {
            reject(new Error(`DNS 반복 실패: ${hostname}`))
          }
          break
        default:
          reject(err)
      }
    })
  })
}

lookupWithRetry('nodejs.org')
  .then((address) => console.log(`해석 완료: ${address}`))
  .catch((err) => console.error(err.message))
