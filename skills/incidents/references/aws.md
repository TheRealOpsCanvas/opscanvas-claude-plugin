# AWS commands for Incidents, from history to postmortem

Read-only, each through an Identity `list_identities` returned for that scope.

- **Alarms and alert rules, their actions, and their history.** `aws cloudwatch describe-alarms`, `aws cloudwatch describe-alarm-history`
- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
- **Errors and events in a window.** `aws logs filter-log-events`
- **What was deployed, and when.** `aws ecs describe-services` (deployments), `aws deploy list-deployments`
- **Who changed what in the control plane, and when, and how long that record is kept.** `aws cloudtrail lookup-events` (about the last 90 days unless a trail is exported), `aws cloudtrail describe-trails`, `aws cloudtrail get-trail-status`
