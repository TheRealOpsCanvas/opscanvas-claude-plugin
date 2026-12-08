# AWS commands for Upgrades and migrations

Read-only, each through an Identity `list_identities` returned for that scope.

- **Runtime, engine and platform versions in use, and their support dates from the provider.** `aws eks describe-cluster`, `aws eks describe-cluster-versions`, `aws rds describe-db-instances`, `aws rds describe-db-major-engine-versions`, `aws rds describe-pending-maintenance-actions`, `aws lambda get-function-configuration`
- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
- **Backups, snapshots, their age, retention and failed jobs.** `aws backup list-recovery-points-by-resource`, `aws backup list-backup-jobs --by-state FAILED`, `aws rds describe-db-snapshots`
