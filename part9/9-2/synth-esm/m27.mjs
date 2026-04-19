export const NAME = 'module-27'
export const VALUE = 27
export const TABLE = [27, 27*2, 27*3, 27*4, 27*5]

export class Helper {
  constructor() { this.id = 27 }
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
