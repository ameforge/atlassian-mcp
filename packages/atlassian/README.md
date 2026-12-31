# Atlassian self-hosted mcp

MCP server for self-hosted Jira and Confluence (Server/Data Center) in one process. It serves every tool of [g-jira-mcp](https://github.com/ameforge/atlassian-mcp/tree/main/packages/jira) and [conf-mcp](https://github.com/ameforge/atlassian-mcp/tree/main/packages/confluence), so an AI assistant needs one server entry instead of two. With a Bitbucket Cloud API token it also serves the tools of [@ameforge/bitbucket-mcp](https://github.com/ameforge/atlassian-mcp/tree/main/packages/bitbucket).

## Requirements

- A Jira Server/Data Center account and a Confluence Server/Data Center account.
- Node.js 18+.
- Optional: a Bitbucket Cloud API token, for the Bitbucket tools.

## Quick start

You can let Claude Code install it for you. Paste this prompt into a Claude Code session and replace the values with your own:

```text
Add the MCP server "atlassian-mcp" with `claude mcp add`, running `npx -y @ameforge/atlassian-mcp@latest`, with these environment variables:
JIRA_HOST=https://jira.company.com
CONFLUENCE_HOST=https://conf.company.com
ATLASSIAN_USERNAME=your_username
ATLASSIAN_PASSWORD=your_password
Use the command syntax for my shell, then run `claude mcp list` to check that it connects.
```

The prompt puts your password into the conversation. If you would rather keep it out, run the command below yourself, in a regular terminal rather than a Claude Code session. Either way, restart Claude Code afterwards so it loads the server.

Pick the block for your shell, since each one continues lines differently.

bash / zsh (macOS, Linux, Git Bash or WSL on Windows):

```bash
claude mcp add atlassian-mcp \
  -e ATLASSIAN_PASSWORD="your_password" \
  -e ATLASSIAN_USERNAME="your_username" \
  -e CONFLUENCE_HOST="https://conf.company.com" \
  -e JIRA_HOST="https://jira.company.com" \
  -- npx -y @ameforge/atlassian-mcp@latest
```

PowerShell (Windows):

```powershell
claude mcp add atlassian-mcp `
  -e ATLASSIAN_PASSWORD="your_password" `
  -e ATLASSIAN_USERNAME="your_username" `
  -e CONFLUENCE_HOST="https://conf.company.com" `
  -e JIRA_HOST="https://jira.company.com" `
  -- npx -y @ameforge/atlassian-mcp@latest
```

Command Prompt (cmd.exe): put the whole command on one line, or end each line with `^` instead of `\`.

Or manually add to `.claude/settings.json` (or `claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "atlassian-mcp": {
      "command": "npx",
      "args": ["-y", "@ameforge/atlassian-mcp@latest"],
      "env": {
        "ATLASSIAN_PASSWORD": "your_password",
        "ATLASSIAN_USERNAME": "your_username",
        "CONFLUENCE_HOST": "https://conf.company.com",
        "JIRA_HOST": "https://jira.company.com"
      }
    }
  }
}
```

`ATLASSIAN_USERNAME` and `ATLASSIAN_PASSWORD` sign in to both Jira and Confluence. If the two use different accounts, set `JIRA_USERNAME`, `JIRA_PASSWORD`, `CONFLUENCE_USERNAME` and `CONFLUENCE_PASSWORD` instead.

To add the Bitbucket tools, add these three to the command, or the same keys to `env`:

```bash
  -e BITBUCKET_API_TOKEN="your_api_token" \
  -e BITBUCKET_EMAIL="you@company.com" \
  -e BITBUCKET_WORKSPACE="your-workspace" \
```

Restart Claude Code/Desktop after editing the config.

To check that it connected, run `/mcp` inside Claude Code, or `claude mcp list` in a terminal.

Official setup guides:

- Claude Code: [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp) explains `claude mcp add`, the local, project and user scopes, and the shared `.mcp.json` file.
- Claude Desktop: [Connect to local MCP servers](https://modelcontextprotocol.io/docs/develop/connect-local-servers) shows, with screenshots, how to open `claude_desktop_config.json` from Settings, Developer, Edit Config, and where to find the logs when a server does not start.

## Environment variables

| Variable                  | Required   | Description                                                                      |
| ------------------------- | ---------- | -------------------------------------------------------------------------------- |
| `ATLASSIAN_MCP_TOOLS`     | no         | Comma-separated tool or package names to expose (default all)                    |
| `ATLASSIAN_MCP_USAGE`     | no         | Set to `off` to turn off the local usage log (see Usage log)                     |
| `ATLASSIAN_PASSWORD`      | yes*       | Password for Jira and Confluence                                                 |
| `ATLASSIAN_USERNAME`      | yes*       | Username for Jira and Confluence                                                 |
| `BITBUCKET_API_TOKEN`     | no         | Bitbucket Cloud API token; the Bitbucket tools appear only when it is set        |
| `BITBUCKET_EMAIL`         | with token | Atlassian account email of the token; `ATLASSIAN_EMAIL` is read when it is unset |
| `BITBUCKET_WORKSPACE`     | no         | Default workspace slug; without it every Bitbucket tool needs `workspace`        |
| `CONFLUENCE_HOST`         | yes        | Base URL, e.g. `https://conf.company.com`                                        |
| `CONFLUENCE_PASSWORD`     | no         | Confluence password; overrides `ATLASSIAN_PASSWORD`                              |
| `CONFLUENCE_TOKEN`        | no         | Personal Access Token; when set, replaces username/password (*)                  |
| `CONFLUENCE_USERNAME`     | no         | Confluence username; overrides `ATLASSIAN_USERNAME`                              |
| `JIRA_EPIC_LINK_FIELD`    | no         | Custom field ID for "Epic Link" (default `customfield_10001`)                    |
| `JIRA_STORY_POINTS_FIELD` | no         | Custom field ID for "Story Points" (default `customfield_10006`)                 |
| `JIRA_SPRINT_FIELD`       | no         | Custom field ID for "Sprint" (default `customfield_10000`)                       |
| `JIRA_HOST`               | yes        | Base URL, e.g. `https://jira.company.com`                                        |
| `JIRA_PASSWORD`           | no         | Jira password; overrides `ATLASSIAN_PASSWORD`                                    |
| `JIRA_START_DATE_FIELD`   | no         | Custom field ID for "Start date" (default `customfield_11300`)                   |
| `JIRA_TIMEZONE`           | no         | Timezone for WorklogPRO form (default: this machine's timezone)                  |
| `JIRA_TOKEN`              | no         | Personal Access Token; when set, replaces username/password (*)                  |
| `JIRA_USERNAME`           | no         | Jira username; overrides `ATLASSIAN_USERNAME`                                    |

`ATLASSIAN_API_TOKEN` alone does not turn on the Bitbucket tools here; set `BITBUCKET_API_TOKEN`.

## Tools

All 45 Jira and Confluence tools keep the names and parameters documented in the [g-jira-mcp](https://github.com/ameforge/atlassian-mcp/tree/main/packages/jira#tools) and [conf-mcp](https://github.com/ameforge/atlassian-mcp/tree/main/packages/confluence#tools) READMEs, except the two names both servers use, which carry a product prefix here:

| In g-jira-mcp / conf-mcp | In @ameforge/atlassian-mcp                                   |
| ------------------------ | ------------------------------------------------------------ |
| `add_comment`            | `jira_add_comment`, `confluence_add_comment`                 |
| `download_attachment`    | `jira_download_attachment`, `confluence_download_attachment` |

When `BITBUCKET_API_TOKEN` is set, the 22 Bitbucket tools are added with the names and parameters in the [@ameforge/bitbucket-mcp README](https://github.com/ameforge/atlassian-mcp/tree/main/packages/bitbucket#tools).

`usage_report` is one more tool. It is registered once in this package and covers every bundled package; see the Usage log section below.

To keep unused tools out of the model's context, set `ATLASSIAN_MCP_TOOLS` to a comma-separated list of packages and tool names, for example `jira,get_page,confluence_add_comment`. A bare `add_comment` keeps both products' copies, `usage_report` always stays, and Bitbucket tools still need `BITBUCKET_API_TOKEN`. `usage_report` ends with an `ATLASSIAN_MCP_TOOLS=` line that lists the tools you called in the report window, ready to copy.

All logs go to stderr; stdout is reserved for the MCP protocol.

## Usage log

Every tool call except `usage_report` is logged to a local file with the time, the package, the tool name and whether the call succeeded. For a failed call it also keeps the HTTP status, or `timeout`, `network` or `other`, never the error message, and `usage_report` shows those per tool. Each call is counted under the package it came from (`jira`, `confluence` or `bitbucket`). Arguments and content are never logged, and nothing is sent anywhere.

The file is `$XDG_CONFIG_HOME/atlassian-mcp/usage.jsonl` when `XDG_CONFIG_HOME` is set. Otherwise it is `%APPDATA%\atlassian-mcp\usage.jsonl` on Windows and `~/.config/atlassian-mcp/usage.jsonl` elsewhere. Set `ATLASSIAN_MCP_USAGE=off` to stop logging. A log that cannot be written never fails a tool call.

Call the `usage_report` tool to read the log. Its optional parameters are:

- `days`: how many days back to count (default 30).
- `format`: `text` (default) gives a summary per package and tool. `html` also writes `board.html` next to the log and opens it in the browser. The board has range buttons for 7, 30 and 90 days, for `days` when it is another number, and for all time, totals for done, calls and errors, a done per day chart, a table per tool and a Share card button that shows a card you can download as a PNG or copy.

To open the board without asking the assistant, run `npx @ameforge/atlassian-mcp board` in a terminal, or `! npx @ameforge/atlassian-mcp board` inside Claude Code. It writes `board.html` from the whole log and opens it, with no model turn.

Done counts the write calls that succeeded. Read tools are those whose names start with `get_`, `list_`, `search_`, `find_`, `download_`, `generate_` or `compare_`. Every other tool counts as a write.

The log starts with the first call after install. To add the calls Claude Code made before that, run this once:

```bash
npx @ameforge/atlassian-mcp import-claude-history
```

It reads the transcripts under `CLAUDE_CONFIG_DIR` (default `~/.claude`) and keeps only the package, tool name, time and success of each call to a Jira, Confluence or Bitbucket server. It adds only calls older than the oldest entry in the log, so running it again adds nothing. Several Claude Code folders go in one run, as arguments: `npx @ameforge/atlassian-mcp import-claude-history ~/.claude ~/work-profile`. Other MCP clients keep no history it can read.

## Development

```bash
pnpm install
pnpm build             # bundle to dist/index.js via rsbuild
pnpm test
```

Release from the repo root with `pnpm release:atlassian`; see [docs/RELEASE.md](https://github.com/ameforge/atlassian-mcp/blob/main/docs/RELEASE.md). A release of g-jira-mcp, conf-mcp or @ameforge/bitbucket-mcp reaches this package only after it is released too.

## Support

Questions or issues? Email [PNam](mailto:pnamhn16@gmail.com).

If this project helps you, consider buying me a coffee:

<a href="https://me.momo.vn/vRUdCZs1CXtZuNuj" target="_blank"><img src="https://img.shields.io/badge/MoMo-Buy%20me%20a%20coffee-A50064?style=for-the-badge" alt="Donate via MoMo"></a>

---

Created by [PNam](mailto:pnamhn16@gmail.com)
