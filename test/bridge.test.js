import { test, expect } from "bun:test";
import { execFileSync } from "node:child_process";

test("stdio initialize and tools/list against EasyMapLeads", () => {
  const result = execFileSync("node", ["test/check-remote.mjs"], {encoding:"utf8"});
  expect(result).toContain("initialize OK, tools/list OK");
}, 45000);

for (const [method, expected] of Object.entries({
  initialize: {protocolVersion: "2025-06-18", capabilities: {tools: {}}},
  "tools/list": {tools: [{name: "get_export_schema"}]}
})) {
  test("stdio forwards " + method + " and preserves the request ID", () => {
    const params = method === "initialize" ? {protocolVersion: "2025-06-18"} : {};
    const request = {jsonrpc: "2.0", id: "request-1", method, params};
    const output = execFileSync("node", ["--import", "./test/mock.mjs", "bin/easymapleads-mcp.js"], {
      input: JSON.stringify(request) + "\n", encoding: "utf8"
    });
    expect(JSON.parse(output)).toEqual({jsonrpc: "2.0", id: request.id, result: expected});
  });
}
