# Azure commands for Review an Application's architecture and its tradeoffs

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **How each data store is replicated, how it fails over, and its point-in-time recovery and deletion protection.** `az postgres flexible-server show`, `az sql db show`
- **What is reachable from outside.** `az network nsg list`, `az network public-ip list`
- **Who can do what: roles, policies, bindings, trust and last use.** `az role assignment list`
- **Alarms and alert rules, their actions, and their history.** `az monitor metrics alert list`
- **Traffic, errors, latency and saturation over time.** `az monitor metrics list`
