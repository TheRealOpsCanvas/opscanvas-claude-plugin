# Kubernetes commands for Deploying to production

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **What was deployed, and when.** `kubectl rollout history`
- **Traffic, errors, latency and saturation over time.** `kubectl top`
