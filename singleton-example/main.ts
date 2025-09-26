// main.ts
import Logger from './singleton/Logger';
// import runTest from './utils/test';

const logger = Logger.getInstance();

logger.log('App started');
// runTest();
logger.log('App finished');

console.log('\nAll logs:');
console.log(logger.getLogs());

