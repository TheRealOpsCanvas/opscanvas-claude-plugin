# OpsCanvas Claude Code plugin

This repository is the public Claude Code plugin and marketplace for
[OpsCanvas](https://github.com/TheRealOpsCanvas/opscanvas-operator).

It holds only the staged plugin published by OpsCanvas releases: the launcher,
plugin manifests, hooks, and skills. It does not contain OpsCanvas product
source.

## Install

```bash
claude plugin marketplace add TheRealOpsCanvas/opscanvas-claude-plugin
claude plugin install opscanvas@opscanvas
```

Then run setup once in a terminal (`opscanvas setup`, or
`npx @opscanvas/opscanvas setup` if the CLI is not on your PATH). The plugin
does not start the background daemon by itself.

## License

GPL-3.0-only, the same license as `@opscanvas/opscanvas`.
