export class Logger {
  private debugMode: boolean

  constructor(debug: boolean = false) {
    this.debugMode = debug
  }

  setDebug(debug: boolean): void {
    this.debugMode = debug
  }

  info(message: string, ...args: any[]): void {
    if (this.debugMode) {
      console.info(`[SDK INFO] ${message}`, ...args)
    }
  }

  warn(message: string, ...args: any[]): void {
    if (this.debugMode) {
      console.warn(`[SDK WARN] ${message}`, ...args)
    }
  }

  error(message: string, ...args: any[]): void {
    if (this.debugMode) {
      console.error(`[SDK ERROR] ${message}`, ...args)
    }
  }

  debug(message: string, ...args: any[]): void {
    if (this.debugMode) {
      console.debug(`[SDK DEBUG] ${message}`, ...args)
    }
  }
}