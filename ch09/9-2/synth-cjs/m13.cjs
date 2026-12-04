const NAME = 'module-13'
const VALUE = 13
const TABLE = [13, 13*2, 13*3, 13*4, 13*5]

class Helper {
  constructor() { this.id = 13 }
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
