const NAME = 'module-6'
const VALUE = 6
const TABLE = [6, 6*2, 6*3, 6*4, 6*5]

class Helper {
  constructor() { this.id = 6 }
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
