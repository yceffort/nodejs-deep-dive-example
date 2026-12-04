export const NAME = 'module-14'
export const VALUE = 14
export const TABLE = [14, 14*2, 14*3, 14*4, 14*5]

export class Helper {
  constructor() { this.id = 14 }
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
