# Azure commands for Cost efficiency

Read-only, each through an Identity `list_identities` returned for that scope.

- **Traffic, errors, latency and saturation over time.** `az monitor metrics list`
- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **What exists in an account or organization, with its tags.** `az account list`, `az graph query`, `az resource list`
- **The provider's own sizing and cost recommendations.** `az advisor recommendation list --category Cost`
- **Retention and lifecycle rules on stored data and logs.** `az monitor log-analytics workspace show` (retention), `az storage account management-policy show`
