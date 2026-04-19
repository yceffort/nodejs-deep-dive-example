const NAME = 'module-39'
const VALUE = 39
const TABLE = [39, 39*2, 39*3, 39*4, 39*5]

class Helper {
  constructor() { this.id = 39 }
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
