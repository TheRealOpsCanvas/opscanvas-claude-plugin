# Azure commands for Launch readiness

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **Traffic, errors, latency and saturation over time.** `az monitor metrics list`
- **Quotas and current usage against them.** `az vm list-usage`, `az network list-usages`; for address space, `az network vnet list-usage`
- **Alarms and alert rules, their actions, and their history.** `az monitor metrics alert list`
- **Runtime, engine and platform versions in use, and their support dates from the provider.** `az aks show`, `az aks get-versions`
- **Certificates and when each expires or renews.** `az keyvault certificate list`
