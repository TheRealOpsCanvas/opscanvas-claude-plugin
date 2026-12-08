# Azure commands for Security posture

Read-only, each through an Identity `list_identities` returned for that scope.

- **The provider's own security findings.** `az security assessment list`, `az security alert list`
- **Who can do what: roles, policies, bindings, trust and last use.** `az role assignment list`
- **Who changed what in the control plane, and when, and how long that record is kept.** `az monitor activity-log list`, `az monitor diagnostic-settings subscription list`
- **Account-wide security services: threat detection, organization guardrails, key rotation and the security contact.** `az security pricing list`, `az policy assignment list`
- **Which identity a credential is, and what it can do.** `az account show`
