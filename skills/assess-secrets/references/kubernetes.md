# Kubernetes commands for Secrets

Read-only, each through an Identity `list_identities` returned for that scope.

- **Which secrets exist, who can read them, and when each was rotated and last used (names and dates, never values).** `kubectl get secrets -o custom-columns=NAME:.metadata.name,TYPE:.type`
- **Who can do what: roles, policies, bindings, trust and last use.** `kubectl get rolebindings,clusterrolebindings -A`, `kubectl auth can-i --list --as <subject>`
- **Which identity a credential is, and what it can do.** `kubectl auth can-i --list`
