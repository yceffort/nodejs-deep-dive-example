const NAME = 'module-15'
const VALUE = 15
const TABLE = [15, 15*2, 15*3, 15*4, 15*5]

class Helper {
  constructor() { this.id = 15 }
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
