"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Car = void 0;
class Car {
    constructor(name = 'Corrola') {
        this.bodyParts = [];
        this.name = name;
    }
    drive() {
        console.log(this.name, " car is driving");
    }
    addBodyPart(part) {
        this.bodyParts.push(part);
    }
}
exports.Car = Car;
