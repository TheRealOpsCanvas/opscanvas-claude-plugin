# GitHub commands for Deploying to production

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `gh run list --workflow <file>`
- **Pipeline definitions, recent runs, and how Production deploys are protected.** `gh run list`, `gh workflow view`, `gh api repos/<owner>/<repo>/environments`, `gh api repos/<owner>/<repo>/branches/<branch>/protection`, `gh api repos/<owner>/<repo>/actions/permissions/workflow` (the default token), `gh api orgs/<org>/actions/runner-groups`
