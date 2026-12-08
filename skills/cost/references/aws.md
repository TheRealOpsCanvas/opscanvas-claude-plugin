# AWS commands for Cost allocation and a bill that jumped

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `aws ecs describe-services` (deployments), `aws deploy list-deployments`
- **Who changed what in the control plane, and when, and how long that record is kept.** `aws cloudtrail lookup-events` (about the last 90 days unless a trail is exported), `aws cloudtrail describe-trails`, `aws cloudtrail get-trail-status`
- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
