# AWS commands for Failover readiness

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
- **Restores that were actually run, and how long they took.** `aws backup list-restore-jobs`, `aws backup list-restore-testing-plans`, `aws rds describe-events` for recent failovers
- **How each data store is replicated, how it fails over, and its point-in-time recovery and deletion protection.** `aws rds describe-db-clusters`, `aws rds describe-db-instances`, `aws dynamodb describe-continuous-backups`
