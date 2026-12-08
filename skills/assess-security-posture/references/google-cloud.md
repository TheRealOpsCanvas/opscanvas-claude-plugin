# Google Cloud commands for Security posture

Read-only, each through an Identity `list_identities` returned for that scope.

- **The provider's own security findings.** `gcloud scc findings list`
- **Who can do what: roles, policies, bindings, trust and last use.** `gcloud projects get-iam-policy`, `gcloud recommender recommendations list --recommender=google.iam.policy.Recommender`
- **Who changed what in the control plane, and when, and how long that record is kept.** `gcloud logging read 'logName:"cloudaudit.googleapis.com%2Factivity"'`, `gcloud logging sinks list`
- **Account-wide security services: threat detection, organization guardrails, key rotation and the security contact.** `gcloud org-policies list --organization <id>`, `gcloud kms keys list --keyring <ring> --location <location>`
- **Which identity a credential is, and what it can do.** `gcloud auth list`
