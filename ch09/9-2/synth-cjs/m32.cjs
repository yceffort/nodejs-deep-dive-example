const NAME = 'module-32'
const VALUE = 32
const TABLE = [32, 32*2, 32*3, 32*4, 32*5]

class Helper {
  constructor() { this.id = 32 }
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
