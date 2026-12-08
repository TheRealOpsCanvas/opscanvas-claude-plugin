# Google Cloud commands for Exposure

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is reachable from outside.** `gcloud compute firewall-rules list`, `gcloud sql instances describe`
- **Certificates and when each expires or renews.** `gcloud certificate-manager certificates list`
- **What exists in an account or organization, with its tags.** `gcloud projects list`, `gcloud asset search-all-resources`
- **Which identity a credential is, and what it can do.** `gcloud auth list`
- **How a cluster is configured: who can reach its API endpoint, and how its secrets are encrypted.** `gcloud container clusters describe`
