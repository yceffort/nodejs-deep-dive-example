const NAME = 'module-48'
const VALUE = 48
const TABLE = [48, 48*2, 48*3, 48*4, 48*5]

class Helper {
  constructor() { this.id = 48 }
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
