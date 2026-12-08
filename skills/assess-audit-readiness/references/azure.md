# Azure commands for Audit readiness

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `az containerapp revision list`
- **Who can do what: roles, policies, bindings, trust and last use.** `az role assignment list`
- **Who changed what in the control plane, and when, and how long that record is kept.** `az monitor activity-log list`, `az monitor diagnostic-settings subscription list`
