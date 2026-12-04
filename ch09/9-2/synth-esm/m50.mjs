export const NAME = 'module-50'
export const VALUE = 50
export const TABLE = [50, 50*2, 50*3, 50*4, 50*5]

export class Helper {
  constructor() { this.id = 50 }
  doSomething(input) { return `${NAME}:${input}` }
  combine(a, b) { return a + b + VALUE }
  describe() { return { name: NAME, value: VALUE, table: TABLE } }
}

export function compute(x) {
  let r = x
  for (let k = 0; k < 5; k++) r = r * VALUE + k
  return r
}

export default new Helper()
