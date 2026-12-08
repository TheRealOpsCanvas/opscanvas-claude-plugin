# Kubernetes commands for Security posture

Read-only, each through an Identity `list_identities` returned for that scope.

- **Who can do what: roles, policies, bindings, trust and last use.** `kubectl get rolebindings,clusterrolebindings -A`, `kubectl auth can-i --list --as <subject>`
- **Who changed what in the control plane, and when, and how long that record is kept.** the cluster's audit log where the provider exposes it
- **Which identity a credential is, and what it can do.** `kubectl auth can-i --list`
