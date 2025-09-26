// utils/testLogger.ts
import Logger from '../singleton/Logger';

function testtIfLoggerIsSingleton(): void {
  const firstInstance = Logger.getInstance();
  const secondInstance = Logger.getInstance();
  firstInstance.log('First instance log');
  secondInstance.log('Second instance log');

  if (firstInstance === secondInstance) {
    console.log('Logger is a singleton: instances are same.');
    console.log(Logger.instance);
    
  } else {
    throw new Error('Logger is NOT a singleton: instances are different.');
    // console.log('Logger is a singleton: both instances are the same.');
  }
}

testtIfLoggerIsSingleton();
