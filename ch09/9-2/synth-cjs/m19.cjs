const NAME = 'module-19'
const VALUE = 19
const TABLE = [19, 19*2, 19*3, 19*4, 19*5]

class Helper {
  constructor() { this.id = 19 }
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
