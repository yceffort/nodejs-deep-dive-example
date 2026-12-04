export const NAME = 'module-2'
export const VALUE = 2
export const TABLE = [2, 2*2, 2*3, 2*4, 2*5]

export class Helper {
  constructor() { this.id = 2 }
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
