# Kubernetes commands for Health checks and SLA reports

Read-only, each through an Identity `list_identities` returned for that scope.

- **Traffic, errors, latency and saturation over time.** `kubectl top`
- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **What was deployed, and when.** `kubectl rollout history`
