# Google Cloud commands for Review an Application's architecture and its tradeoffs

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `gcloud run services describe`
- **How each data store is replicated, how it fails over, and its point-in-time recovery and deletion protection.** `gcloud sql instances describe`
- **What is reachable from outside.** `gcloud compute firewall-rules list`, `gcloud sql instances describe`
- **Who can do what: roles, policies, bindings, trust and last use.** `gcloud projects get-iam-policy`, `gcloud recommender recommendations list --recommender=google.iam.policy.Recommender`
- **Alarms and alert rules, their actions, and their history.** `gcloud monitoring policies list`
- **Traffic, errors, latency and saturation over time.** `gcloud monitoring time-series list`
