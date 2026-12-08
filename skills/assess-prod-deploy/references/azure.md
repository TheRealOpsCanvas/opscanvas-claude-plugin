# Azure commands for Deploying to production

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **What was deployed, and when.** `az containerapp revision list`
- **Alarms and alert rules, their actions, and their history.** `az monitor metrics alert list`
- **Traffic, errors, latency and saturation over time.** `az monitor metrics list`
