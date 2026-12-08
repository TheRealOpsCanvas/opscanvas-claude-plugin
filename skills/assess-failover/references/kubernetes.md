# Kubernetes commands for Failover readiness

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **Traffic, errors, latency and saturation over time.** `kubectl top`
- **What the code declares against what is there.** the deployment controller's sync status (`argocd app get`, `flux get kustomizations`), or `kubectl get -o yaml` against the manifest; `kubectl diff` needs write access a read-only Identity does not have.
