# Google Cloud commands for Environment parity

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `gcloud run services describe`
- **Runtime, engine and platform versions in use, and their support dates from the provider.** `gcloud container clusters describe`, `gcloud container get-server-config`
- **What is reachable from outside.** `gcloud compute firewall-rules list`, `gcloud sql instances describe`
