# Azure commands for Lifecycle

Read-only, each through an Identity `list_identities` returned for that scope.

- **Runtime, engine and platform versions in use, and their support dates from the provider.** `az aks show`, `az aks get-versions`
- **Certificates and when each expires or renews.** `az keyvault certificate list`
- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **Images, their digests, and when each was built.** `az acr manifest list-metadata`
