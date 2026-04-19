const NAME = 'module-45'
const VALUE = 45
const TABLE = [45, 45*2, 45*3, 45*4, 45*5]

class Helper {
  constructor() { this.id = 45 }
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
