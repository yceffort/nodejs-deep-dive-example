const NAME = 'module-31'
const VALUE = 31
const TABLE = [31, 31*2, 31*3, 31*4, 31*5]

class Helper {
  constructor() { this.id = 31 }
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
