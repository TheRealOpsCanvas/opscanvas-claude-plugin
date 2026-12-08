# Google Cloud commands for Decommission

Read-only, each through an Identity `list_identities` returned for that scope.

- **Traffic, errors, latency and saturation over time.** `gcloud monitoring time-series list`
- **Backups, snapshots, their age, retention and failed jobs.** `gcloud sql backups list`
- **What exists in an account or organization, with its tags.** `gcloud projects list`, `gcloud asset search-all-resources`
- **Who can do what: roles, policies, bindings, trust and last use.** `gcloud projects get-iam-policy`, `gcloud recommender recommendations list --recommender=google.iam.policy.Recommender`
- **DNS records and what each points at.** `gcloud dns record-sets list --zone <zone>`
