# Google Cloud commands for Failover readiness

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `gcloud run services describe`
- **Traffic, errors, latency and saturation over time.** `gcloud monitoring time-series list`
- **Restores that were actually run, and how long they took.** `gcloud sql operations list`
- **How each data store is replicated, how it fails over, and its point-in-time recovery and deletion protection.** `gcloud sql instances describe`
