# Kubernetes commands for Observability

Read-only, each through an Identity `list_identities` returned for that scope.

- **Traffic, errors, latency and saturation over time.** `kubectl top`
- **Errors and events in a window.** `kubectl logs`, `kubectl get events`
- **What was deployed, and when.** `kubectl rollout history`
- **What the code declares against what is there.** the deployment controller's sync status (`argocd app get`, `flux get kustomizations`), or `kubectl get -o yaml` against the manifest; `kubectl diff` needs write access a read-only Identity does not have.
