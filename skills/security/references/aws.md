# AWS commands for Security hardening and findings

Read-only, each through an Identity `list_identities` returned for that scope.

- **The provider's own security findings.** `aws securityhub get-findings`, `aws guardduty list-findings`
- **Who can do what: roles, policies, bindings, trust and last use.** `aws iam get-role`, `aws iam list-attached-role-policies`, `aws iam get-account-authorization-details`, `aws iam generate-service-last-accessed-details`, `aws accessanalyzer list-findings-v2`
- **What is reachable from outside.** `aws ec2 describe-security-groups`, `aws elbv2 describe-load-balancers`, `aws s3api get-public-access-block`, `aws rds describe-db-instances` (PubliclyAccessible)
- **Which secrets exist, who can read them, and when each was rotated and last used (names and dates, never values).** `aws secretsmanager list-secrets`, `aws secretsmanager describe-secret`
- **Who changed what in the control plane, and when, and how long that record is kept.** `aws cloudtrail lookup-events` (about the last 90 days unless a trail is exported), `aws cloudtrail describe-trails`, `aws cloudtrail get-trail-status`
- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **Which identity a credential is, and what it can do.** `aws sts get-caller-identity`
