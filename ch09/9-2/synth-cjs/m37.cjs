const NAME = 'module-37'
const VALUE = 37
const TABLE = [37, 37*2, 37*3, 37*4, 37*5]

class Helper {
  constructor() { this.id = 37 }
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
