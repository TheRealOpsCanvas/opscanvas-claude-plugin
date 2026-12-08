# AWS commands for Pipeline supply chain

Read-only, each through an Identity `list_identities` returned for that scope.

- **Who can do what: roles, policies, bindings, trust and last use.** `aws iam get-role`, `aws iam list-attached-role-policies`, `aws iam get-account-authorization-details`, `aws iam generate-service-last-accessed-details`, `aws accessanalyzer list-findings-v2`
- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **Which identity a credential is, and what it can do.** `aws sts get-caller-identity`
