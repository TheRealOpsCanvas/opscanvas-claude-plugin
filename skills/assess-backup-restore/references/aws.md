# AWS commands for Backup and restore

Read-only, each through an Identity `list_identities` returned for that scope.

- **Backups, snapshots, their age, retention and failed jobs.** `aws backup list-recovery-points-by-resource`, `aws backup list-backup-jobs --by-state FAILED`, `aws rds describe-db-snapshots`
- **Restores that were actually run, and how long they took.** `aws backup list-restore-jobs`, `aws backup list-restore-testing-plans`, `aws rds describe-events` for recent failovers
- **Who can do what: roles, policies, bindings, trust and last use.** `aws iam get-role`, `aws iam list-attached-role-policies`, `aws iam get-account-authorization-details`, `aws iam generate-service-last-accessed-details`, `aws accessanalyzer list-findings-v2`
- **Alarms and alert rules, their actions, and their history.** `aws cloudwatch describe-alarms`, `aws cloudwatch describe-alarm-history`
