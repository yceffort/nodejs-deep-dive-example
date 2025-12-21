// examples/part1/1-3/1-3-5-immediate-vs-timeout-io.js
const fs = require('fs')

fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0)
  setImmediate(() => console.log('immediate'))
})
