# Google Cloud commands for Security hardening and findings

Read-only, each through an Identity `list_identities` returned for that scope.

- **The provider's own security findings.** `gcloud scc findings list`
- **Who can do what: roles, policies, bindings, trust and last use.** `gcloud projects get-iam-policy`, `gcloud recommender recommendations list --recommender=google.iam.policy.Recommender`
- **What is reachable from outside.** `gcloud compute firewall-rules list`, `gcloud sql instances describe`
- **Which secrets exist, who can read them, and when each was rotated and last used (names and dates, never values).** `gcloud secrets list`
- **Who changed what in the control plane, and when, and how long that record is kept.** `gcloud logging read 'logName:"cloudaudit.googleapis.com%2Factivity"'`, `gcloud logging sinks list`
- **What is running, at what count and version or image digest.** `gcloud run services describe`
- **Which identity a credential is, and what it can do.** `gcloud auth list`
