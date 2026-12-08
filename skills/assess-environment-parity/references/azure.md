# Azure commands for Environment parity

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **Runtime, engine and platform versions in use, and their support dates from the provider.** `az aks show`, `az aks get-versions`
- **What is reachable from outside.** `az network nsg list`, `az network public-ip list`
