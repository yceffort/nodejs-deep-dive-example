/**
 * 예제 5.1.2 ERR_ACCESS_DENIED 에러 객체의 구조
 * 실행: node --permission examples/part5/5-1/5-1-2-error-object.js
 */

import fs from 'node:fs'

try {
  fs.readFileSync('/etc/shadow')
} catch (err) {
  console.log('name:       ', err.name) // Error
  console.log('code:       ', err.code) // ERR_ACCESS_DENIED
  console.log('permission: ', err.permission) // FileSystemRead
  console.log('resource:   ', err.resource) // /etc/shadow
  console.log('message:    ', err.message)
  // 예: Access to this API has been restricted.
}
