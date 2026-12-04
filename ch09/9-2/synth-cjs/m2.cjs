const NAME = 'module-2'
const VALUE = 2
const TABLE = [2, 2*2, 2*3, 2*4, 2*5]

class Helper {
  constructor() { this.id = 2 }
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
