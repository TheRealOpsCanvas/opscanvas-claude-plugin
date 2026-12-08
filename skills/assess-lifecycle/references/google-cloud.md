# Google Cloud commands for Lifecycle

Read-only, each through an Identity `list_identities` returned for that scope.

- **Runtime, engine and platform versions in use, and their support dates from the provider.** `gcloud container clusters describe`, `gcloud container get-server-config`
- **Certificates and when each expires or renews.** `gcloud certificate-manager certificates list`
- **What is running, at what count and version or image digest.** `gcloud run services describe`
- **Images, their digests, and when each was built.** `gcloud artifacts docker images list`
