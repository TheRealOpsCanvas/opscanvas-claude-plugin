# Kubernetes commands for Security hardening and findings

Read-only, each through an Identity `list_identities` returned for that scope.

- **Who can do what: roles, policies, bindings, trust and last use.** `kubectl get rolebindings,clusterrolebindings -A`, `kubectl auth can-i --list --as <subject>`
- **What is reachable from outside.** `kubectl get svc,ingress -A`, and the cluster endpoint's access from the provider's cluster describe
- **Which secrets exist, who can read them, and when each was rotated and last used (names and dates, never values).** `kubectl get secrets -o custom-columns=NAME:.metadata.name,TYPE:.type`
- **Who changed what in the control plane, and when, and how long that record is kept.** the cluster's audit log where the provider exposes it
- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **Which identity a credential is, and what it can do.** `kubectl auth can-i --list`
