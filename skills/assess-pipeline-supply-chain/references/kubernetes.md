# Kubernetes commands for Pipeline supply chain

Read-only, each through an Identity `list_identities` returned for that scope.

- **Who can do what: roles, policies, bindings, trust and last use.** `kubectl get rolebindings,clusterrolebindings -A`, `kubectl auth can-i --list --as <subject>`
- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **Which identity a credential is, and what it can do.** `kubectl auth can-i --list`
