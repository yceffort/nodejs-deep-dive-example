const NAME = 'module-49'
const VALUE = 49
const TABLE = [49, 49*2, 49*3, 49*4, 49*5]

class Helper {
  constructor() { this.id = 49 }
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
