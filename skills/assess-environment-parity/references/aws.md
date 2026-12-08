# AWS commands for Environment parity

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **Runtime, engine and platform versions in use, and their support dates from the provider.** `aws eks describe-cluster`, `aws eks describe-cluster-versions`, `aws rds describe-db-instances`, `aws rds describe-db-major-engine-versions`, `aws rds describe-pending-maintenance-actions`, `aws lambda get-function-configuration`
- **What is reachable from outside.** `aws ec2 describe-security-groups`, `aws elbv2 describe-load-balancers`, `aws s3api get-public-access-block`, `aws rds describe-db-instances` (PubliclyAccessible)
