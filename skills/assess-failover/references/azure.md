# Azure commands for Failover readiness

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `az containerapp show`, `az webapp show`
- **Traffic, errors, latency and saturation over time.** `az monitor metrics list`
- **Restores that were actually run, and how long they took.** `az backup job list --operation Restore`
- **How each data store is replicated, how it fails over, and its point-in-time recovery and deletion protection.** `az postgres flexible-server show`, `az sql db show`
