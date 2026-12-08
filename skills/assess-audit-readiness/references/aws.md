# AWS commands for Audit readiness

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `aws ecs describe-services` (deployments), `aws deploy list-deployments`
- **Who can do what: roles, policies, bindings, trust and last use.** `aws iam get-role`, `aws iam list-attached-role-policies`, `aws iam get-account-authorization-details`, `aws iam generate-service-last-accessed-details`, `aws accessanalyzer list-findings-v2`
- **Who changed what in the control plane, and when, and how long that record is kept.** `aws cloudtrail lookup-events` (about the last 90 days unless a trail is exported), `aws cloudtrail describe-trails`, `aws cloudtrail get-trail-status`
