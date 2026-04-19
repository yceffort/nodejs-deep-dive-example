export const NAME = 'module-33'
export const VALUE = 33
export const TABLE = [33, 33*2, 33*3, 33*4, 33*5]

export class Helper {
  constructor() { this.id = 33 }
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
