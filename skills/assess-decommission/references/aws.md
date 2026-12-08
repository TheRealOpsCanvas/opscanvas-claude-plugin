# AWS commands for Decommission

Read-only, each through an Identity `list_identities` returned for that scope.

- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
- **Backups, snapshots, their age, retention and failed jobs.** `aws backup list-recovery-points-by-resource`, `aws backup list-backup-jobs --by-state FAILED`, `aws rds describe-db-snapshots`
- **What exists in an account or organization, with its tags.** `aws organizations list-accounts`, `aws account get-alternate-contact`, `aws resourcegroupstaggingapi get-resources`
- **Who can do what: roles, policies, bindings, trust and last use.** `aws iam get-role`, `aws iam list-attached-role-policies`, `aws iam get-account-authorization-details`, `aws iam generate-service-last-accessed-details`, `aws accessanalyzer list-findings-v2`
- **DNS records and what each points at.** `aws route53 list-hosted-zones`, `aws route53 list-resource-record-sets --hosted-zone-id <id>`
