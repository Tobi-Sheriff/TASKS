import { Injectable } from '../di/container';

@Injectable
export class A {
  print() {
    console.log('A: Hello from A');
  }
}
