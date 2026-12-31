import assert from "node:assert/strict";

/** @param {unknown} url @param {RequestInit} [init] */
globalThis.fetch = async (url, init) => {
  assert.equal(url, "https://easymapleads.com/mcp");
  assert.equal(init?.method, "POST");
  const {id, method, params} = JSON.parse(String(init?.body));
  const result = method === "initialize"
    ? {protocolVersion: params.protocolVersion, capabilities: {tools: {}}}
    : method === "tools/list" ? {tools: [{name: "get_export_schema"}]} : null;
  return Response.json({jsonrpc: "2.0", id, result});
};
