"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MCP_SERVER_CONFIG = exports.API_BASE_URL = exports.GOPLUS_API_SECRET = exports.GOPLUS_API_KEY = void 0;
const commander_1 = require("commander");
// Create command instance
const program = new commander_1.Command();
// Define command line options
program
    .option('-k, --key <key>', 'GoPlus API Key')
    .option('-s, --secret <secret>', 'GoPlus API Secret')
    .parse(process.argv);
const options = program.opts();
// GoPlus API configuration.
// Credentials may be supplied either as command line flags (--key/--secret) or
// as environment variables. Environment variables are preferred when the server
// is launched by a client such as an MCP Bundle (.mcpb), since process
// arguments are visible to other processes on the machine.
exports.GOPLUS_API_KEY = options.key || process.env.GOPLUS_API_KEY || "";
exports.GOPLUS_API_SECRET = options.secret || process.env.GOPLUS_API_SECRET || "";
// API base URL (fixed)
exports.API_BASE_URL = "https://api.gopluslabs.io/api/v1";
// MCP server configuration
exports.MCP_SERVER_CONFIG = {
    name: "GoPlus MCP",
    version: "1.0.1"
};
