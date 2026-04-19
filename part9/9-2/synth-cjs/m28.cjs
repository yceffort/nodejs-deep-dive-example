const NAME = 'module-28'
const VALUE = 28
const TABLE = [28, 28*2, 28*3, 28*4, 28*5]

class Helper {
  constructor() { this.id = 28 }
  doSomething(input) { return `${NAME}:${input}` }
  combine(a, b) { return a + b + VALUE }
  describe() { return { name: NAME, value: VALUE, table: TABLE } }
}

function compute(x) {
  let r = x
  for (let k = 0; k < 5; k++) r = r * VALUE + k
  return r
}

module.exports = { NAME, VALUE, TABLE, Helper, compute, default: new Helper() }
