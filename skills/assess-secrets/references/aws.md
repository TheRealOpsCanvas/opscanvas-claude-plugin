# AWS commands for Secrets

Read-only, each through an Identity `list_identities` returned for that scope.

- **Which secrets exist, who can read them, and when each was rotated and last used (names and dates, never values).** `aws secretsmanager list-secrets`, `aws secretsmanager describe-secret`
- **Who can do what: roles, policies, bindings, trust and last use.** `aws iam get-role`, `aws iam list-attached-role-policies`, `aws iam get-account-authorization-details`, `aws iam generate-service-last-accessed-details`, `aws accessanalyzer list-findings-v2`
- **Which identity a credential is, and what it can do.** `aws sts get-caller-identity`
- **How a cluster is configured: who can reach its API endpoint, and how its secrets are encrypted.** `aws eks describe-cluster`
