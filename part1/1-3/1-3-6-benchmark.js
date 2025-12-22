// examples/part1/1-3/1-3-6-benchmark.js
const http = require('http')
const fs = require('fs')
const path = require('path')

const DATA_FILE = path.join(__dirname, 'data-large.json')

// 테스트용 대용량 데이터 파일 생성 (약 1MB)
if (!fs.existsSync(DATA_FILE)) {
  console.log('대용량 테스트 파일 생성 중...')
  const items = []
  for (let i = 0; i < 10000; i++) {
    items.push({
      id: i,
      name: `item_${i}`,
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      value: Math.random() * 1000,
      timestamp: Date.now(),
    })
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify({ items }, null, 2))
  console.log(`파일 생성 완료: ${(fs.statSync(DATA_FILE).size / 1024).toFixed(0)}KB`)
}

const MODE = process.argv[2] || 'async'
const PORT = 3000

if (MODE === 'async') {
  // 비동기 서버
  const server = http.createServer((req, res) => {
    fs.readFile(DATA_FILE, (err, data) => {
      if (err) {
        res.writeHead(500)
        res.end('Error')
        return
      }
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(data)
    })
  })

  server.listen(PORT, () => {
    console.log(`비동기 서버 실행 중: http://localhost:${PORT}`)
    console.log('벤치마크: ab -n 1000 -c 100 http://localhost:3000/')
  })
} else {
  // 동기 서버
  const server = http.createServer((req, res) => {
    const data = fs.readFileSync(DATA_FILE)
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(data)
  })

  server.listen(PORT, () => {
    console.log(`동기 서버 실행 중: http://localhost:${PORT}`)
    console.log('벤치마크: ab -n 1000 -c 100 http://localhost:3000/')
  })
}
