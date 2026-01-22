"use strict";
/**
 * Example: How to use the database connection
 *
 * This file demonstrates how to connect to MongoDB and use the models.
 * Copy this pattern to your main application entry point (index.ts).
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = __importDefault(require("./database"));
// import { User, Application, Document, Service } from '../models';
// @ts-ignore - Example function
async function initializeApp() {
    // Connect to MongoDB
    await (0, database_1.default)();
    // Now you can use the models
    // Example: Find all active services
    // const activeServices = await Service.find({ isActive: true });
    // console.log('Active services:', activeServices);
    // Example: Create a new user
    // const newUser = new User({ ... });
    // await newUser.save();
}
// Call this in your main index.ts file
// initializeApp().catch(console.error);
//# sourceMappingURL=database.example.js.map