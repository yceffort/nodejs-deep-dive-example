const NAME = 'module-21'
const VALUE = 21
const TABLE = [21, 21*2, 21*3, 21*4, 21*5]

class Helper {
  constructor() { this.id = 21 }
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
