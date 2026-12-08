# AWS commands for Health checks and SLA reports

Read-only, each through an Identity `list_identities` returned for that scope.

- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
- **Alarms and alert rules, their actions, and their history.** `aws cloudwatch describe-alarms`, `aws cloudwatch describe-alarm-history`
- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **What was deployed, and when.** `aws ecs describe-services` (deployments), `aws deploy list-deployments`
