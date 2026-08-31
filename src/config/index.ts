import { Command } from 'commander';

// Create command instance
const program = new Command();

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
export const GOPLUS_API_KEY = options.key || process.env.GOPLUS_API_KEY || "";
export const GOPLUS_API_SECRET = options.secret || process.env.GOPLUS_API_SECRET || "";

// API base URL (fixed)
export const API_BASE_URL = "https://api.gopluslabs.io/api/v1";

// MCP server configuration
export const MCP_SERVER_CONFIG = {
  name: "GoPlus MCP",
  version: "1.0.1"
};