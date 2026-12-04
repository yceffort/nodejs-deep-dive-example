// types/index.d.ts
export function getInstance(): { id: number; createdAt: Date }

export class ValidationError extends Error {
  field: string
  constructor(message: string, field: string)
}