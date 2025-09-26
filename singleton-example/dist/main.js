"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// main.ts
const Logger_1 = __importDefault(require("./singleton/Logger"));
// import runTest from './utils/test';
const logger = Logger_1.default.getInstance();
logger.log('App started');
// runTest();
logger.log('App finished');
console.log('\nAll logs:');
console.log(logger.getLogs());
