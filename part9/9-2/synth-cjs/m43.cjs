const NAME = 'module-43'
const VALUE = 43
const TABLE = [43, 43*2, 43*3, 43*4, 43*5]

class Helper {
  constructor() { this.id = 43 }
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
