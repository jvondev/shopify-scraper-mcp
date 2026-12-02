#!/usr/bin/env node
import { startStdioMcpServer } from "./lib/stdio-server.js";
startStdioMcpServer("shopify", "shopify-scraper-mcp");
