# Kubernetes commands for Accounts and credentials

Read-only, each through an Identity `list_identities` returned for that scope.

- **Which identity a credential is, and what it can do.** `kubectl auth can-i --list`
- **Who can do what: roles, policies, bindings, trust and last use.** `kubectl get rolebindings,clusterrolebindings -A`, `kubectl auth can-i --list --as <subject>`
- **What exists in an account or organization, with its tags.** `kubectl get all -A`
