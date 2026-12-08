# Google Cloud commands for Deployments and blast radius

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `gcloud run services describe`
- **Who can do what: roles, policies, bindings, trust and last use.** `gcloud projects get-iam-policy`, `gcloud recommender recommendations list --recommender=google.iam.policy.Recommender`
- **Traffic, errors, latency and saturation over time.** `gcloud monitoring time-series list`
