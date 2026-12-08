# AWS commands for Hand work off and report upward

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `aws ecs describe-services` (deployments), `aws deploy list-deployments`
- **Alarms and alert rules, their actions, and their history.** `aws cloudwatch describe-alarms`, `aws cloudwatch describe-alarm-history`
- **Runtime, engine and platform versions in use, and their support dates from the provider.** `aws eks describe-cluster`, `aws eks describe-cluster-versions`, `aws rds describe-db-instances`, `aws rds describe-db-major-engine-versions`, `aws rds describe-pending-maintenance-actions`, `aws lambda get-function-configuration`
- **Certificates and when each expires or renews.** `aws acm list-certificates`, `aws acm describe-certificate`
- **Quotas and current usage against them.** `aws service-quotas list-service-quotas`, `aws service-quotas list-requested-service-quota-change-history`; for address space and scaling limits, `aws ec2 describe-subnets` (available addresses), `aws eks describe-nodegroup` (scaling maximum)
