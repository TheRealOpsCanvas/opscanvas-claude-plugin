# AWS commands for Plan a change and its cost

Read-only, each through an Identity `list_identities` returned for that scope.

- **Who changed what in the control plane, and when, and how long that record is kept.** `aws cloudtrail lookup-events` (about the last 90 days unless a trail is exported), `aws cloudtrail describe-trails`, `aws cloudtrail get-trail-status`
- **What was deployed, and when.** `aws ecs describe-services` (deployments), `aws deploy list-deployments`
