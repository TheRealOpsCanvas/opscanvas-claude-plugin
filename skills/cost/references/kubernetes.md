# Kubernetes commands for Cost allocation and a bill that jumped

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `kubectl rollout history`
- **Who changed what in the control plane, and when, and how long that record is kept.** the cluster's audit log where the provider exposes it
- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **Traffic, errors, latency and saturation over time.** `kubectl top`
