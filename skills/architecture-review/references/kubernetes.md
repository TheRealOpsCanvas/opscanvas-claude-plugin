# Kubernetes commands for Review an Application's architecture and its tradeoffs

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **What is reachable from outside.** `kubectl get svc,ingress -A`, and the cluster endpoint's access from the provider's cluster describe
- **Who can do what: roles, policies, bindings, trust and last use.** `kubectl get rolebindings,clusterrolebindings -A`, `kubectl auth can-i --list --as <subject>`
- **Traffic, errors, latency and saturation over time.** `kubectl top`
