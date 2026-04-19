const NAME = 'module-44'
const VALUE = 44
const TABLE = [44, 44*2, 44*3, 44*4, 44*5]

class Helper {
  constructor() { this.id = 44 }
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
