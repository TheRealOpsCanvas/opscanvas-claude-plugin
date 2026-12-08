# AWS commands for Deploying to production

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **What was deployed, and when.** `aws ecs describe-services` (deployments), `aws deploy list-deployments`
- **Alarms and alert rules, their actions, and their history.** `aws cloudwatch describe-alarms`, `aws cloudwatch describe-alarm-history`
- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
