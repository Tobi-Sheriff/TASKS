"use strict";
// singleton/Logger.ts
Object.defineProperty(exports, "__esModule", { value: true });
class Logger {
    constructor() {
        // private instancetwo: Logger = new Logger;
        this.logs = [];
    }
    static getInstance() {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
        // return new Logger();
    }
    log(message) {
        const timestamp = new Date().toISOString();
        const entry = `[${timestamp}] ${message}`;
        this.logs.push(entry);
        // console.log(`Logger ${message}`);
    }
    getLogs() {
        return [...this.logs];
    }
}
exports.default = Logger;
