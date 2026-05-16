import readline from 'node:readline/promises';

export const readlineService = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
