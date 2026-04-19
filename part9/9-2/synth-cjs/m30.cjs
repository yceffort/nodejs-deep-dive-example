const NAME = 'module-30'
const VALUE = 30
const TABLE = [30, 30*2, 30*3, 30*4, 30*5]

class Helper {
  constructor() { this.id = 30 }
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
