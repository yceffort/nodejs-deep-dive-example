const NAME = 'module-7'
const VALUE = 7
const TABLE = [7, 7*2, 7*3, 7*4, 7*5]

class Helper {
  constructor() { this.id = 7 }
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
