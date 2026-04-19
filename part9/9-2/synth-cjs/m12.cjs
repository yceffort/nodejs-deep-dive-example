const NAME = 'module-12'
const VALUE = 12
const TABLE = [12, 12*2, 12*3, 12*4, 12*5]

class Helper {
  constructor() { this.id = 12 }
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
