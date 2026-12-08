# Google Cloud commands for Accounts and credentials

Read-only, each through an Identity `list_identities` returned for that scope.

- **Which identity a credential is, and what it can do.** `gcloud auth list`
- **Who can do what: roles, policies, bindings, trust and last use.** `gcloud projects get-iam-policy`, `gcloud recommender recommendations list --recommender=google.iam.policy.Recommender`
- **What exists in an account or organization, with its tags.** `gcloud projects list`, `gcloud asset search-all-resources`
