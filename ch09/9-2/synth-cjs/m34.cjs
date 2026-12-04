const NAME = 'module-34'
const VALUE = 34
const TABLE = [34, 34*2, 34*3, 34*4, 34*5]

class Helper {
  constructor() { this.id = 34 }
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
