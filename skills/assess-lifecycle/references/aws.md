# AWS commands for Lifecycle

Read-only, each through an Identity `list_identities` returned for that scope.

- **Runtime, engine and platform versions in use, and their support dates from the provider.** `aws eks describe-cluster`, `aws eks describe-cluster-versions`, `aws rds describe-db-instances`, `aws rds describe-db-major-engine-versions`, `aws rds describe-pending-maintenance-actions`, `aws lambda get-function-configuration`
- **Certificates and when each expires or renews.** `aws acm list-certificates`, `aws acm describe-certificate`
- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **Images, their digests, and when each was built.** `aws ecr describe-images`
