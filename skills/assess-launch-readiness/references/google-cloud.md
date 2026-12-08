# Google Cloud commands for Launch readiness

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `gcloud run services describe`
- **Traffic, errors, latency and saturation over time.** `gcloud monitoring time-series list`
- **Quotas and current usage against them.** `gcloud compute regions describe`
- **Alarms and alert rules, their actions, and their history.** `gcloud monitoring policies list`
- **Runtime, engine and platform versions in use, and their support dates from the provider.** `gcloud container clusters describe`, `gcloud container get-server-config`
- **Certificates and when each expires or renews.** `gcloud certificate-manager certificates list`
