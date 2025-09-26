import { Injectable } from '../di/container';
import { B } from './b';

@Injectable
export class C {
  constructor(private b: B) {}

  print() {
    console.log('C: Calling B from C');
    this.b.print();
  }

  onInit() {
    console.log('C: Hello from C Print');
  }
}
