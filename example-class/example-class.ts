export class Car {
  name: string;
  bodyParts: string[] = [];

  constructor(name = 'Corrola') {
    this.name = name;
  }

  drive() {
    console.log(this.name, " car is driving");
  }

  addBodyPart(part: string) {
    this.bodyParts.push(part);
  }
}