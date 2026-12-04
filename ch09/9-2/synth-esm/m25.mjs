export const NAME = 'module-25'
export const VALUE = 25
export const TABLE = [25, 25*2, 25*3, 25*4, 25*5]

export class Helper {
  constructor() { this.id = 25 }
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
