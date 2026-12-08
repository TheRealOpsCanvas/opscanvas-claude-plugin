# Kubernetes commands for Exposure

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is reachable from outside.** `kubectl get svc,ingress -A`, and the cluster endpoint's access from the provider's cluster describe
- **What exists in an account or organization, with its tags.** `kubectl get all -A`
- **Which identity a credential is, and what it can do.** `kubectl auth can-i --list`
