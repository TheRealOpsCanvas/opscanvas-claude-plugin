# Google Cloud commands for Triage findings from another tool

Read-only, each through an Identity `list_identities` returned for that scope.

- **The provider's own security findings.** `gcloud scc findings list`
- **What exists in an account or organization, with its tags.** `gcloud projects list`, `gcloud asset search-all-resources`
- **What is reachable from outside.** `gcloud compute firewall-rules list`, `gcloud sql instances describe`
- **Who can do what: roles, policies, bindings, trust and last use.** `gcloud projects get-iam-policy`, `gcloud recommender recommendations list --recommender=google.iam.policy.Recommender`
- **What is running, at what count and version or image digest.** `gcloud run services describe`
- **Which identity a credential is, and what it can do.** `gcloud auth list`
