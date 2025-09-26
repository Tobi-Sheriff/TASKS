"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Injectable = Injectable;
exports.resolveDependencies = resolveDependencies;
exports.getInstance = getInstance;
// File: di/container.ts
const registry = new Map();
const resolved = new Map();
function Injectable(target) {
    console.log(`Registering ${target.name}`);
    registry.set(target.name, target);
}
function resolveDependencies() {
    return __awaiter(this, void 0, void 0, function* () {
        for (const [name, clazz] of registry.entries()) {
            yield instantiate(clazz);
        }
    });
}
function instantiate(clazz) {
    return __awaiter(this, void 0, void 0, function* () {
        if (resolved.has(clazz.name))
            return resolved.get(clazz.name);
        const depsTypes = Reflect.getMetadata('design:paramtypes', clazz) || [];
        const deps = yield Promise.all(depsTypes.map((depType) => instantiate(depType)));
        const instance = new clazz(...deps);
        resolved.set(clazz.name, instance);
        if (typeof instance.onInit === 'function') {
            yield instance.onInit();
        }
        return instance;
    });
}
function getInstance(name) {
    return resolved.get(name);
}
