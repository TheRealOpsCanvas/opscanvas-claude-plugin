# AWS commands for Deployments and blast radius

Read-only, each through an Identity `list_identities` returned for that scope.

- **What was deployed, and when.** `aws ecs describe-services` (deployments), `aws deploy list-deployments`
- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **Who can do what: roles, policies, bindings, trust and last use.** `aws iam get-role`, `aws iam list-attached-role-policies`, `aws iam get-account-authorization-details`, `aws iam generate-service-last-accessed-details`, `aws accessanalyzer list-findings-v2`
- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
