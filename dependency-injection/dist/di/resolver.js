"use strict";
// import "reflect-metadata";
// import { container } from "./container";
// export function resolve<T>(target: new (...args: any[]) => T): T {
//   const tokens = Reflect.getMetadata("design:paramtypes", target);
//   if (!tokens) throw new Error(`No metadata found for ${target}. Did you forget @Injectable()?`);
//   const injections = tokens.map((token: any) => {
//     const registered = container.get(token);
//     if (!registered) throw new Error(`Dependency ${token.name} not registered in container.`);
//     return resolve(token);
//   });
//   return new target(...injections);
// }
