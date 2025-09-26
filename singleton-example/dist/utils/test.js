"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// utils/testLogger.ts
const Logger_1 = __importDefault(require("../singleton/Logger"));
function testtIfLoggerIsSingleton() {
    const firstInstance = Logger_1.default.getInstance();
    const secondInstance = Logger_1.default.getInstance();
    firstInstance.log('First instance log');
    secondInstance.log('Second instance log');
    if (firstInstance === secondInstance) {
        console.log('Logger is a singleton: instances are same.');
        console.log(Logger_1.default.instance);
    }
    else {
        throw new Error('Logger is NOT a singleton: instances are different.');
        // console.log('Logger is a singleton: both instances are the same.');
    }
}
testtIfLoggerIsSingleton();
