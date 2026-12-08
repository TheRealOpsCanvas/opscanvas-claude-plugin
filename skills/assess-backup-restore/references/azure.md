# Azure commands for Backup and restore

Read-only, each through an Identity `list_identities` returned for that scope.

- **Backups, snapshots, their age, retention and failed jobs.** `az backup item list`, `az backup job list`
- **Restores that were actually run, and how long they took.** `az backup job list --operation Restore`
- **Who can do what: roles, policies, bindings, trust and last use.** `az role assignment list`
- **Alarms and alert rules, their actions, and their history.** `az monitor metrics alert list`
