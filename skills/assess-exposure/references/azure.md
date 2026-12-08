# Azure commands for Exposure

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is reachable from outside.** `az network nsg list`, `az network public-ip list`
- **Certificates and when each expires or renews.** `az keyvault certificate list`
- **What exists in an account or organization, with its tags.** `az account list`, `az graph query`, `az resource list`
- **Which identity a credential is, and what it can do.** `az account show`
- **How a cluster is configured: who can reach its API endpoint, and how its secrets are encrypted.** `az aks show`
