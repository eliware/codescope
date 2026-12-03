# [![eliware.org](https://eliware.org/logos/brand.png)](https://discord.gg/M6aTR9eTwN)

## @eliware/codescope [![npm](https://img.shields.io/npm/v/@eliware/codescope)](https://www.npmjs.com/package/@eliware/codescope) [![License](https://img.shields.io/github/license/eliware/codescope)](https://github.com/eliware/codescope/blob/main/LICENSE) [![CI](https://github.com/eliware/codescope/actions/workflows/ci.yaml/badge.svg)](https://github.com/eliware/codescope/actions/workflows/ci.yaml)

A structured OpenAI CLI for focused codebase reviews, suggestions, and token estimates.

## Table of Contents

- [Features](#features)
- [Requirements](#requirements)
- [Setup](#setup)
- [Usage](#usage)
- [Development](#development)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Security](#security)
- [Configuration](#configuration)
- [Operations](#operations)
- [Commands](#commands)
- [Exit codes](#exit-codes)
- [Support](#support)
- [Links](#links)
- [License](#license)

## Features

CodeScope reviews repository content, reports issues, suggests improvements, and estimates token use and cost.
CodeScope does not change a reviewed repository or run its tests.
See the [documentation index](docs/README.md) for user guides.
See [specifications](specs/README.md) for repository rules.

## Requirements

Use Node.js 26 or later.
Create an OpenAI API token.

## Setup

Install CodeScope as a global command.

```text
npm install -g @eliware/codescope
```

The command entrypoint is `bin/codescope.mjs`.
The package export is `src/cli/main.mjs`.
The package files include `src/`, `docs/`, `README.md`, `AGENTS.md`, `LICENSE`, `RELEASE_NOTES.md`, `bin/`, `specs/`, and `prompts/`.

Use numeric `MAJOR.MINOR.PATCH` versions that match the applied convention version.
Follow Eliware Operations for release approval. Passing validation does not authorize publication.

Read the [setup guide](docs/quick-start.md) to install and run CodeScope.

## Usage

Run CodeScope from the repository that you want to inspect.

```text
codescope all
codescope review release
codescope suggest architecture
```

Read [release notes](RELEASE_NOTES.md) for version changes.
Read the [command guide](docs/commands.md) for commands and options.

## Development

Read [AGENTS.md](AGENTS.md) for repository instructions.

## Testing

Run `npm test` to validate CodeScope.

## Troubleshooting

Read the [troubleshooting guide](docs/troubleshooting.md) for help with common errors.

## Security

CodeScope sends selected repository content to OpenAI.
Remove secrets and private data from that content before you run CodeScope.
Read [Operations and data](docs/operations.md) for request and data details.

## Configuration

Set `OPENAI_API_TOKEN` in the process environment or in `~/.codescope`.
Read the [configuration guide](docs/configuration.md) for token rules and command values.

## Operations

Read [Operations and data](docs/operations.md) for context selection, request behavior, output, and usage.

## Commands

Use the `all` profile to request findings across the supplied repository content.
Use `review <profile>` to request a focused inspection.
Use `suggest <profile>` to request improvement ideas.
Use `refactor` to request refactoring guidance.
Use `conventions` to find differences from applicable Eliware Test conventions.
Use `prompt <text>` to send a custom request with the `all` repository context.

```text
codescope [options] <profile>
codescope review <profile> [options]
codescope suggest <profile> [options]
codescope refactor [options]
codescope conventions [options]
codescope prompt <text> [options]
```

Use `codescope --help` to print the setup guide.
Use `codescope --version` to print the package version.
Do not use `--usage` or `--dry-run` with help or version commands.

Use `--add <text>` to append request instructions.
Use `--model <name>` to select a supported model.
Use `--effort <level>` to set the reasoning level.

Use `--usage` to report token counts and estimated cost after a live request.
Use `--dry-run` with `--usage` to count input tokens without requesting a response.

Use `--debug-request` to print request and response data to standard error.
Use `--web-search` to enable web lookup for one request.

The default model is `gpt-6-luna`.
The default reasoning level is `none`.
Web lookup is off by default.
The `prompt`, `refactor`, and `conventions` commands do not support `--usage` or `--dry-run`.
Read the [command guide](docs/commands.md) for profile names, option rules, and examples.

## Exit codes

CodeScope returns `0` when a request completes.
Reported issues and verdicts do not change this code.

| Code  | Meaning                                        |
| ----- | ---------------------------------------------- |
| `0`   | The command completed.                         |
| `2`   | The command or option syntax is invalid.       |
| `3`   | The API token or its configuration is invalid. |
| `4`   | CodeScope cannot read or use the input.        |
| `5`   | The provider request failed.                   |
| `6`   | The provider response is invalid.              |
| `124` | The request timed out.                         |
| `130` | The user stopped the command with SIGINT.      |
| `143` | The system stopped the command with SIGTERM.   |

## Support

For help, questions, or to chat with the author and community, visit:

[![Discord](https://eliware.org/logos/discord_96.png)](https://discord.gg/M6aTR9eTwN)[![eliware.org](https://eliware.org/logos/eliware_96.png)](https://discord.gg/M6aTR9eTwN)

**[eliware.org on Discord](https://discord.gg/M6aTR9eTwN)**

## Links

- [Home Page](https://eliware.org)
- [GitHub Org](https://github.com/eliware)
- [GitHub Repo](https://github.com/eliware/codescope)
- [Bug Reports](https://github.com/eliware/codescope/issues)
- [npm](https://www.npmjs.com/package/@eliware/codescope)
- [Discord](https://discord.gg/M6aTR9eTwN)

## License

[MIT © Eliware](LICENSE)
