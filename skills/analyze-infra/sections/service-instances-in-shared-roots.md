Software a shared root installs onto the infrastructure that root declares is a Service Instance in
that root's Core Infrastructure, never in an Environment: a helm_release, a kubernetes_manifest, or
the equivalent declared in a root whose Execution Surface you report as a shared coreInfraSignals
declaration, installing onto what that root declares, such as an ingress controller or a certificate
manager installed onto the cluster declared beside it. A provider-managed add-on of that cluster (an
EKS add-on in cluster_addons or aws_eks_addon, a GKE or AKS built-in add-on) is part of the cluster
the provider operates, not software installed onto it, and is no Service Instance; the same
component installed by its own helm_release is. Report it as a serviceInstances entry with
coreInfrastructure: {"root": ..., "appliedWith": ...}, the root and configuration exactly as that
declaration reports them, in place of applicationName and environmentName, which it leaves out
entirely; one entry per configuration the root is applied with. Set deployedName to the release's
own name as the declaration gives it, logicalServiceName to the software it installs as the
declaration names it (the chart, say), and runsOn to the surface it installs onto, and cite the
declaring block. Its deploy is the job that applies the root, already a deployments entry naming
that Core Infrastructure; report no deployments entry for the Instance itself. The test is where the
declaration lives. A helm_release in infra-live's shared root terraform/clusters, applied with
prod.tfvars, installing an ingress controller onto the cluster ops-prod declared beside it, is in
that Core Infrastructure. What an application_scoped root declares, such as storefront's own infra
directory declaring the distribution its site is served from, is never in a Core Infrastructure: the
job that applies that root deploys an Instance in an Environment, reported as above. Never invent a
platform Application or Environment to hold software a shared root installs, and never name both an
Environment and a root for one Instance.
