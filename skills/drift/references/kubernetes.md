# Kubernetes commands for Find drift and bring it back into code

Read-only, each through an Identity `list_identities` returned for that scope.

- **What the code declares against what is there.** the deployment controller's sync status (`argocd app get`, `flux get kustomizations`), or `kubectl get -o yaml` against the manifest; `kubectl diff` needs write access a read-only Identity does not have.
- **What exists in an account or organization, with its tags.** `kubectl get all -A`
- **Who changed what in the control plane, and when, and how long that record is kept.** the cluster's audit log where the provider exposes it
