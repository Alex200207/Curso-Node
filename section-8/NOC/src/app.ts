// import { ServerApp } from './presentation/server';
import { envs } from './config/plugins/envs.plugins';
export const name: string = 'Alex';

console.log(`Hello, ${name}!`);

(async () => {
  main();
})();

function main() {
  // ServerApp.start();
  console.log(envs)
}
