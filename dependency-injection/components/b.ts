import { Injectable } from '../di/container';
import { A } from './a';

@Injectable
export class B {
  constructor(private a: A) {}

  print() {
    console.log('B: Calling A from B');
    this.a.print();
  }
}
