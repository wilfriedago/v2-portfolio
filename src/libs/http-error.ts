export type HttpErrorOptions = ErrorOptions & {
  code?: string
  status?: number
}

export class HttpError extends Error {
  code?: string
  status?: number

  constructor(message?: string, options?: HttpErrorOptions) {
    super(message, options)
    this.name = 'HttpError'
    this.code = options?.code
    this.status = options?.status
  }
}
