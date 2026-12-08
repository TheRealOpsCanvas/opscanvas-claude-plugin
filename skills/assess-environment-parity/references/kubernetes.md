# Kubernetes commands for Environment parity

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `kubectl get deploy,pods -n <ns> -o wide`
- **Runtime, engine and platform versions in use, and their support dates from the provider.** `kubectl version`, `kubectl get nodes -o wide`
- **What the code declares against what is there.** the deployment controller's sync status (`argocd app get`, `flux get kustomizations`), or `kubectl get -o yaml` against the manifest; `kubectl diff` needs write access a read-only Identity does not have.
- **What is reachable from outside.** `kubectl get svc,ingress -A`, and the cluster endpoint's access from the provider's cluster describe
