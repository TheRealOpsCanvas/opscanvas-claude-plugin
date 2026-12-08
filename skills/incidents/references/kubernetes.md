# Kubernetes commands for Incidents, from history to postmortem

Read-only, each through an Identity `list_identities` returned for that scope.

- **Traffic, errors, latency and saturation over time.** `kubectl top`
- **Errors and events in a window.** `kubectl logs`, `kubectl get events`
- **What was deployed, and when.** `kubectl rollout history`
- **Who changed what in the control plane, and when, and how long that record is kept.** the cluster's audit log where the provider exposes it
- **What the code declares against what is there.** the deployment controller's sync status (`argocd app get`, `flux get kustomizations`), or `kubectl get -o yaml` against the manifest; `kubectl diff` needs write access a read-only Identity does not have.
