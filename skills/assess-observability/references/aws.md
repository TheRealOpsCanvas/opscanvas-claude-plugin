# AWS commands for Observability

Read-only, each through an Identity `list_identities` returned for that scope.

- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
- **Alarms and alert rules, their actions, and their history.** `aws cloudwatch describe-alarms`, `aws cloudwatch describe-alarm-history`
- **Errors and events in a window.** `aws logs filter-log-events`
- **What was deployed, and when.** `aws ecs describe-services` (deployments), `aws deploy list-deployments`
