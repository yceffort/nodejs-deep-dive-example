// examples/part1/1-3/1-3-6-benchmark.js
const http = require('http')
const fs = require('fs')
const { promisify } = require('util')

const readFileAsync = promisify(fs.readFile)

// 비동기 서버
const asyncServer = http.createServer(async (req, res) => {
  const data = await readFileAsync('./data.json')
  res.end(data)
})

// 동기 서버
const syncServer = http.createServer((req, res) => {
  const data = fs.readFileSync('./data.json')
  res.end(data)
})

// 벤치마크: ab -n 1000 -c 100 http://localhost:3000/
