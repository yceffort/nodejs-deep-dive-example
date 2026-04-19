export const NAME = 'module-43'
export const VALUE = 43
export const TABLE = [43, 43*2, 43*3, 43*4, 43*5]

export class Helper {
  constructor() { this.id = 43 }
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
