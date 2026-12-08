# AWS commands for Cost efficiency

Read-only, each through an Identity `list_identities` returned for that scope.

- **Traffic, errors, latency and saturation over time.** `aws cloudwatch get-metric-statistics`
- **What is running, at what count and version or image digest.** `aws ecs describe-services`, `aws lambda get-function`, `aws elbv2 describe-target-groups` (health check settings)
- **What exists in an account or organization, with its tags.** `aws organizations list-accounts`, `aws account get-alternate-contact`, `aws resourcegroupstaggingapi get-resources`
- **The provider's own sizing and cost recommendations.** `aws compute-optimizer get-ec2-instance-recommendations`, `aws cost-optimization-hub list-recommendations`
- **Retention and lifecycle rules on stored data and logs.** `aws logs describe-log-groups` (retention), `aws s3api get-bucket-lifecycle-configuration`
