export const NAME = 'module-4'
export const VALUE = 4
export const TABLE = [4, 4*2, 4*3, 4*4, 4*5]

export class Helper {
  constructor() { this.id = 4 }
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
