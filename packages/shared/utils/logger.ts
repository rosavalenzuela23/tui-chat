export default class Logger {
  private name: string;
  private header: string;

  constructor(name: string, parent?: Logger) {
    this.name = name;
    this.header = `[${this.name}]`;
    if (!parent) return;
    this.header = `[${parent.name}] [${name}]`;
  }

  log(message: string) {
    console.log(`${this.header}: ${message}`);
  }

  error(message: string) {
    console.error(`${this.header}: ${message}`);
  }

  warn(message: string) {
    console.warn(`${this.header}: ${message}`);
  }
}
