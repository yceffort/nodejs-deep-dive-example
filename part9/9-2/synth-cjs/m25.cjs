const NAME = 'module-25'
const VALUE = 25
const TABLE = [25, 25*2, 25*3, 25*4, 25*5]

class Helper {
  constructor() { this.id = 25 }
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
