# Kubernetes commands for Deployments and blast radius

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `kubectl rollout history`
- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **Who can do what: roles, policies, bindings, trust and last use.** `kubectl get rolebindings,clusterrolebindings -A`, `kubectl auth can-i --list --as <subject>`
- **Traffic, errors, latency and saturation over time.** `kubectl top`
