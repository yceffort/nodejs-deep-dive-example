const NAME = 'module-4'
const VALUE = 4
const TABLE = [4, 4*2, 4*3, 4*4, 4*5]

class Helper {
  constructor() { this.id = 4 }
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
