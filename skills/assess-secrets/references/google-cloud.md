# Google Cloud commands for Secrets

Read-only, each through an Identity `list_identities` returned for that scope.

- **Which secrets exist, who can read them, and when each was rotated and last used (names and dates, never values).** `gcloud secrets list`
- **Who can do what: roles, policies, bindings, trust and last use.** `gcloud projects get-iam-policy`, `gcloud recommender recommendations list --recommender=google.iam.policy.Recommender`
- **Which identity a credential is, and what it can do.** `gcloud auth list`
- **How a cluster is configured: who can reach its API endpoint, and how its secrets are encrypted.** `gcloud container clusters describe`
