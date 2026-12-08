# AWS commands for Review an Application's architecture and its tradeoffs

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **How each data store is replicated, how it fails over, and its point-in-time recovery and deletion protection.** `aws rds describe-db-clusters`, `aws rds describe-db-instances`, `aws dynamodb describe-continuous-backups`
- **What is reachable from outside.** `aws ec2 describe-security-groups`, `aws elbv2 describe-load-balancers`, `aws s3api get-public-access-block`, `aws rds describe-db-instances` (PubliclyAccessible)
- **Who can do what: roles, policies, bindings, trust and last use.** `aws iam get-role`, `aws iam list-attached-role-policies`, `aws iam get-account-authorization-details`, `aws iam generate-service-last-accessed-details`, `aws accessanalyzer list-findings-v2`
- **Alarms and alert rules, their actions, and their history.** `aws cloudwatch describe-alarms`, `aws cloudwatch describe-alarm-history`
- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
