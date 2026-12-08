# AWS commands for Exposure

Read-only, each through an Identity `list_identities` returned for that scope.

- **What is reachable from outside.** `aws ec2 describe-security-groups`, `aws elbv2 describe-load-balancers`, `aws s3api get-public-access-block`, `aws rds describe-db-instances` (PubliclyAccessible)
- **Certificates and when each expires or renews.** `aws acm list-certificates`, `aws acm describe-certificate`
- **What exists in an account or organization, with its tags.** `aws organizations list-accounts`, `aws account get-alternate-contact`, `aws resourcegroupstaggingapi get-resources`
- **Which identity a credential is, and what it can do.** `aws sts get-caller-identity`
- **How a cluster is configured: who can reach its API endpoint, and how its secrets are encrypted.** `aws eks describe-cluster`
