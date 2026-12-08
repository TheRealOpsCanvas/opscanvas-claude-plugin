# Kubernetes commands for Triage findings from another tool

Read-only, each through an Identity `list_identities` returned for that scope.

- **What exists in an account or organization, with its tags.** `kubectl get all -A`
- **What is reachable from outside.** `kubectl get svc,ingress -A`, and the cluster endpoint's access from the provider's cluster describe
- **Who can do what: roles, policies, bindings, trust and last use.** `kubectl get rolebindings,clusterrolebindings -A`, `kubectl auth can-i --list --as <subject>`
- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **Which identity a credential is, and what it can do.** `kubectl auth can-i --list`
