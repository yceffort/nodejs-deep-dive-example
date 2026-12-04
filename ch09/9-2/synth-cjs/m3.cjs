const NAME = 'module-3'
const VALUE = 3
const TABLE = [3, 3*2, 3*3, 3*4, 3*5]

class Helper {
  constructor() { this.id = 3 }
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
