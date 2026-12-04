const NAME = 'module-1'
const VALUE = 1
const TABLE = [1, 1*2, 1*3, 1*4, 1*5]

class Helper {
  constructor() { this.id = 1 }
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
