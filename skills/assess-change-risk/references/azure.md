# Azure commands for Change risk

Read-only, each through an Identity `list_identities` returned for that scope.

- **Who changed what in the control plane, and when, and how long that record is kept.** `az monitor activity-log list`, `az monitor diagnostic-settings subscription list`
- **Backups, snapshots, their age, retention and failed jobs.** `az backup item list`, `az backup job list`
- **What was deployed, and when.** `az containerapp revision list`
