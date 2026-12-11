# atlassian-mcp

MCP servers for self-hosted Atlassian products (Jira and Confluence Server/Data Center). They let an AI assistant such as Claude Code read and write your Jira and Confluence directly. A Bitbucket Cloud server is included too.

## What you can do

- Search, create and update Jira tickets, move them through the workflow, and change many tickets in one call.
- Log, list and edit work logs, and move tickets between sprints.
- Comment on tickets, attach files, link tickets, add watchers and generate release notes.
- Search, read, create, patch, move and delete Confluence pages, and work with their comments and attachments.
- Browse Bitbucket Cloud repositories, branches, files and commits, open and update pull requests, comment on them and check build status.

## Packages

| Package                                    | npm                       | What it serves                                                                        |
| ------------------------------------------ | ------------------------- | ------------------------------------------------------------------------------------- |
| [packages/jira](packages/jira)             | `g-jira-mcp`              | Jira Server/Data Center (REST API v2)                                                 |
| [packages/confluence](packages/confluence) | `conf-mcp`                | Confluence Server/Data Center (REST API)                                              |
| [packages/bitbucket](packages/bitbucket)   | `@ameforge/bitbucket-mcp` | Bitbucket Cloud (REST API 2.0)                                                        |
| [packages/atlassian](packages/atlassian)   | `@ameforge/atlassian-mcp` | Jira and Confluence from one server, plus Bitbucket when `BITBUCKET_API_TOKEN` is set |

Each package README has the install command, environment variables and tool list. Use `@ameforge/atlassian-mcp` when you work with both Jira and Confluence, so your assistant needs one server entry instead of two.

Official setup guides:

- Claude Code: [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp) explains `claude mcp add`, the local, project and user scopes, and the shared `.mcp.json` file.
- Claude Desktop: [Connect to local MCP servers](https://modelcontextprotocol.io/docs/develop/connect-local-servers) shows, with screenshots, how to open `claude_desktop_config.json` from Settings, Developer, Edit Config, and where to find the logs when a server does not start.

## Development

Requires Node.js 18+ and pnpm.

```bash
pnpm install
pnpm test              # every package
pnpm -w run check      # biome check and tsc, read only
pnpm lint              # same checks, but rewrites files to fix formatting
pnpm build             # every package, each to its own dist/index.js
```

Releases run per package; see [docs/RELEASE.md](docs/RELEASE.md).

## Support

Questions or issues? Email [PNam](mailto:pnamhn16@gmail.com).

If this project helps you, consider buying me a coffee:

<img src="https://raw.githubusercontent.com/ameforge/atlassian-mcp/main/docs/buy-me-a-coffee.jpg" alt="Buy Me A Coffee" width="300">

<a href="https://me.momo.vn/vRUdCZs1CXtZuNuj" target="_blank"><img src="https://img.shields.io/badge/MoMo-%E1%BB%A6ng%20h%E1%BB%99%20t%C3%B4i%20chai%20bia-A50064?style=for-the-badge" alt="Ủng hộ qua MoMo"></a>

---

Created by [PNam](mailto:pnamhn16@gmail.com)
