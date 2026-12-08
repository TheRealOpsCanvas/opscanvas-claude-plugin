# Azure commands for Upgrades and migrations

Read-only, each through an Identity `list_identities` returned for that scope.

- **Runtime, engine and platform versions in use, and their support dates from the provider.** `az aks show`, `az aks get-versions`
- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **Traffic, errors, latency and saturation over time.** `az monitor metrics list`
- **Backups, snapshots, their age, retention and failed jobs.** `az backup item list`, `az backup job list`
