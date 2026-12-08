# Azure commands for Secrets

Read-only, each through an Identity `list_identities` returned for that scope.

- **Which secrets exist, who can read them, and when each was rotated and last used (names and dates, never values).** `az keyvault secret list`
- **Who can do what: roles, policies, bindings, trust and last use.** `az role assignment list`
- **Which identity a credential is, and what it can do.** `az account show`
- **How a cluster is configured: who can reach its API endpoint, and how its secrets are encrypted.** `az aks show`
