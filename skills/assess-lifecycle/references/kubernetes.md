# Kubernetes commands for Lifecycle

Read-only, each through an Identity `list_identities` returned for that scope.

- **Runtime, engine and platform versions in use, and their support dates from the provider.** `kubectl version`, `kubectl get nodes -o wide`
- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
