import { Car } from './example-class';

const carInstance = new Car ('Tesla');
const carInstance1 = new Car ();

console.log(carInstance.name);
carInstance1.addBodyPart('wheel');
carInstance.addBodyPart('door');

console.log(carInstance1);
console.log(carInstance);
