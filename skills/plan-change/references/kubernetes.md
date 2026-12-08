# Kubernetes commands for Plan a change and its cost

Read-only, each through an Identity `list_identities` returned for that scope.

- **What the code declares against what is there.** the deployment controller's sync status (`argocd app get`, `flux get kustomizations`), or `kubectl get -o yaml` against the manifest; `kubectl diff` needs write access a read-only Identity does not have.
- **Who changed what in the control plane, and when, and how long that record is kept.** the cluster's audit log where the provider exposes it
- **What was deployed, and when.** `kubectl rollout history`
