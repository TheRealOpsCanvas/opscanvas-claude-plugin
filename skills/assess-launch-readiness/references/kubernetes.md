# Kubernetes commands for Launch readiness

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **Traffic, errors, latency and saturation over time.** `kubectl top`
- **Quotas and current usage against them.** `kubectl get resourcequota -A`
- **Runtime, engine and platform versions in use, and their support dates from the provider.** `kubectl version`, `kubectl get nodes -o wide`
