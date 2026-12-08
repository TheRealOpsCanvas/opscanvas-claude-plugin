# Azure commands for Incidents, from history to postmortem

Read-only, each through an Identity `list_identities` returned for that scope.

- **Alarms and alert rules, their actions, and their history.** `az monitor metrics alert list`
- **Traffic, errors, latency and saturation over time.** `az monitor metrics list`
- **Errors and events in a window.** `az monitor log-analytics query`
- **What was deployed, and when.** `az containerapp revision list`
- **Who changed what in the control plane, and when, and how long that record is kept.** `az monitor activity-log list`, `az monitor diagnostic-settings subscription list`
