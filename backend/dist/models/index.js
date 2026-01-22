"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Feedback = exports.Analytics = exports.AuditTrail = exports.OTP = exports.Service = exports.Document = exports.Application = exports.User = void 0;
// Export all models from a single entry point
var User_1 = require("./User");
Object.defineProperty(exports, "User", { enumerable: true, get: function () { return __importDefault(User_1).default; } });
var Application_1 = require("./Application");
Object.defineProperty(exports, "Application", { enumerable: true, get: function () { return __importDefault(Application_1).default; } });
var Document_1 = require("./Document");
Object.defineProperty(exports, "Document", { enumerable: true, get: function () { return __importDefault(Document_1).default; } });
var Service_1 = require("./Service");
Object.defineProperty(exports, "Service", { enumerable: true, get: function () { return __importDefault(Service_1).default; } });
var OTP_1 = require("./OTP");
Object.defineProperty(exports, "OTP", { enumerable: true, get: function () { return __importDefault(OTP_1).default; } });
var AuditTrail_1 = require("./AuditTrail");
Object.defineProperty(exports, "AuditTrail", { enumerable: true, get: function () { return __importDefault(AuditTrail_1).default; } });
var Analytics_1 = require("./Analytics");
Object.defineProperty(exports, "Analytics", { enumerable: true, get: function () { return __importDefault(Analytics_1).default; } });
var Feedback_1 = require("./Feedback");
Object.defineProperty(exports, "Feedback", { enumerable: true, get: function () { return __importDefault(Feedback_1).default; } });
// Export types
__exportStar(require("../types/models"), exports);
//# sourceMappingURL=index.js.map