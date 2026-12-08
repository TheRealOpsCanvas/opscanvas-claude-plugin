# Azure commands for Triage findings from another tool

Read-only, each through an Identity `list_identities` returned for that scope.

- **The provider's own security findings.** `az security assessment list`, `az security alert list`
- **What exists in an account or organization, with its tags.** `az account list`, `az graph query`, `az resource list`
- **What is reachable from outside.** `az network nsg list`, `az network public-ip list`
- **Who can do what: roles, policies, bindings, trust and last use.** `az role assignment list`
- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **Which identity a credential is, and what it can do.** `az account show`
