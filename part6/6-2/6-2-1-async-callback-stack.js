// examples/part6/6-2/6-2-1-async-callback-stack.js
const fs = require('fs')

function processData(data) {
  JSON.parse(data)  // 잘못된 JSON이면 에러
}

function readAndProcess() {
  fs.readFile('invalid.json', 'utf8', (err, data) => {
    if (err) throw err
    processData(data)
  })
}

function main() {
  readAndProcess()
}

main()
