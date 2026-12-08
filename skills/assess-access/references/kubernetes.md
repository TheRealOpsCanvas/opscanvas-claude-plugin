# Kubernetes commands for Least-privilege access

Read-only, each through an Identity `list_identities` returned for that scope.

- **Who can do what: roles, policies, bindings, trust and last use.** `kubectl get rolebindings,clusterrolebindings -A`, `kubectl auth can-i --list --as <subject>`
- **Which identity a credential is, and what it can do.** `kubectl auth can-i --list`
