# EasyMapLeads Local Business Data

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-blureshot-easymapleads-mcp-ff947b64/badge.svg)](https://www.tensorblock.co/mcp/servers/github-blureshot-easymapleads-mcp-ff947b64)

Estimate public Google Maps business coverage by location and explore local datasets. The hosted tools are read-only and require no API key. The server allows 60 requests per minute per IP.

[Documentation](https://easymapleads.com/mcp/) | [Server card](https://easymapleads.com/.well-known/mcp/server-card.json)

## Connect over Streamable HTTP

Use `https://easymapleads.com/mcp` as the server URL. Try asking "How many dentists are listed in Austin, Texas?"

## Connect over stdio

Clone this repository and use Node.js 20 or newer. No runtime packages are required. Replace the path below with the absolute path to your checkout.

```json
{
  "mcpServers": {
    "easymapleads": {
      "command": "node",
      "args": [
        "/absolute/path/easymapleads-mcp/bin/easymapleads-mcp.js"
      ]
    }
  }
}
```

The bridge sends requests to EasyMapLeads over HTTPS. Keep sensitive data out of tool inputs.

## Tools

- `estimate_local_leads`
- `list_marketplace_packages`
- `compare_lead_extraction_cost`
- `get_export_schema`

## Verification

Run `npm test` to send real initialize and tools/list requests through the bridge. For type checks and the Bun suite, run `bun install --frozen-lockfile`, `bun run typecheck` and `bun test`.

## License

MIT. See [LICENSE](LICENSE).
