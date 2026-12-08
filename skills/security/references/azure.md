# Azure commands for Security hardening and findings

Read-only, each through an Identity `list_identities` returned for that scope.

- **The provider's own security findings.** `az security assessment list`, `az security alert list`
- **Who can do what: roles, policies, bindings, trust and last use.** `az role assignment list`
- **What is reachable from outside.** `az network nsg list`, `az network public-ip list`
- **Which secrets exist, who can read them, and when each was rotated and last used (names and dates, never values).** `az keyvault secret list`
- **Who changed what in the control plane, and when, and how long that record is kept.** `az monitor activity-log list`, `az monitor diagnostic-settings subscription list`
- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **Which identity a credential is, and what it can do.** `az account show`
