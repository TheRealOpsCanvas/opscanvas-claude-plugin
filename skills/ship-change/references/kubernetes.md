# Kubernetes commands for Ship a change and verify it

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `kubectl rollout history`
- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **Traffic, errors, latency and saturation over time.** `kubectl top`
- **What the code declares against what is there.** the deployment controller's sync status (`argocd app get`, `flux get kustomizations`), or `kubectl get -o yaml` against the manifest; `kubectl diff` needs write access a read-only Identity does not have.
- **Who changed what in the control plane, and when, and how long that record is kept.** the cluster's audit log where the provider exposes it
