const NAME = 'module-38'
const VALUE = 38
const TABLE = [38, 38*2, 38*3, 38*4, 38*5]

class Helper {
  constructor() { this.id = 38 }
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
