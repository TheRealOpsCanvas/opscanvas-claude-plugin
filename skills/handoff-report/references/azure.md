# Azure commands for Hand work off and report upward

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `az containerapp revision list`
- **Alarms and alert rules, their actions, and their history.** `az monitor metrics alert list`
- **Runtime, engine and platform versions in use, and their support dates from the provider.** `az aks show`, `az aks get-versions`
- **Certificates and when each expires or renews.** `az keyvault certificate list`
- **Quotas and current usage against them.** `az vm list-usage`, `az network list-usages`; for address space, `az network vnet list-usage`
