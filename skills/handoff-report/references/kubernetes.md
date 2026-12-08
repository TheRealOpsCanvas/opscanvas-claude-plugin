# Kubernetes commands for Hand work off and report upward

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `kubectl rollout history`
- **Runtime, engine and platform versions in use, and their support dates from the provider.** `kubectl version`, `kubectl get nodes -o wide`
- **Quotas and current usage against them.** `kubectl get resourcequota -A`
