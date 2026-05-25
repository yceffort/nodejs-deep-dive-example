// examples/part8/8-6/8-6-1-inspector-open.js
import inspector from 'node:inspector'

// Inspector 활성화: 포트 9230, 로컬호스트만, 디버거 연결 대기 안 함
inspector.open(9230, '127.0.0.1', false)

console.log('Inspector URL:', inspector.url())
// Inspector URL: ws://127.0.0.1:9230/a1b2c3d4-...

// 작업 수행 후 Inspector 비활성화
inspector.close()
console.log('Inspector URL:', inspector.url())
// Inspector URL: undefined
