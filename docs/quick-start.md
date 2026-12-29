# Setup guide

## Requirements

Install Node.js 26 or a newer version.
Create an OpenAI API token.

## Install

Install codescope as a global command.

```text
npm install -g @eliware/codescope
```

Check the installed version.

```text
codescope --version
```

codescope supports Enterprise Linux.

## Set the API token

Set `OPENAI_API_TOKEN` in the process environment.

Linux shell:

```sh
export OPENAI_API_TOKEN="your-token"
```

codescope uses a nonblank process value first.
If that value is blank or missing, codescope reads `~/.codescope`.

The token file must contain this line:

```text
OPENAI_API_TOKEN=your-token
```

Keep the token outside the repository.
Read the [configuration guide](configuration.md) for token file rules.

## Run codescope

Run codescope from the repository root.
codescope uses the current directory as its root.

```text
cd path/to/repository
codescope all
```

codescope sends selected repository content to OpenAI.
It prints the provider response to standard output.
It does not change repository files or run repository tests.

## Select a task

Use an inspection profile to check for issues.
Use a suggestion profile to get improvement ideas.
Use `refactor` to get refactoring advice.
Use `conventions` to find differences from applicable eliware/test conventions.
Use `prompt` to send a custom request.

```text
codescope review security
codescope suggest architecture
codescope refactor
codescope conventions
codescope prompt "List the main reliability risks"
```

Read the [command guide](commands.md) for profiles and options.
