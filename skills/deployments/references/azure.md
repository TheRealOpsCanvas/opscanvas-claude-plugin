# Azure commands for Deployments and blast radius

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `az containerapp revision list`
- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **Who can do what: roles, policies, bindings, trust and last use.** `az role assignment list`
- **Traffic, errors, latency and saturation over time.** `az monitor metrics list`
