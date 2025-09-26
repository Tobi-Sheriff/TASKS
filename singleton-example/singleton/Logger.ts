// singleton/Logger.ts

class Logger {
  static instance: Logger;
  // private instancetwo: Logger = new Logger;
  private logs: string[] = [];

  private constructor() { }

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
    // return new Logger();
  }

  log(message: string): void {
    const timestamp = new Date().toISOString();
    const entry = `[${timestamp}] ${message}`;
    this.logs.push(entry);
    // console.log(`Logger ${message}`);
  }

  getLogs(): string[] {
    return [...this.logs];
  }
}

export default Logger;
