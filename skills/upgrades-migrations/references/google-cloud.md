# Google Cloud commands for Upgrades and migrations

Read-only, each through an Identity `list_identities` returned for that scope.

- **Runtime, engine and platform versions in use, and their support dates from the provider.** `gcloud container clusters describe`, `gcloud container get-server-config`
- **What is running, at what count and version or image digest.** `gcloud run services describe`
- **Traffic, errors, latency and saturation over time.** `gcloud monitoring time-series list`
- **Backups, snapshots, their age, retention and failed jobs.** `gcloud sql backups list`
