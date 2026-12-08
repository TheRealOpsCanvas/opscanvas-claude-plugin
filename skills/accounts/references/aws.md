# AWS commands for Accounts and credentials

Read-only, each through an Identity `list_identities` returned for that scope.

- **Which identity a credential is, and what it can do.** `aws sts get-caller-identity`
- **Who can do what: roles, policies, bindings, trust and last use.** `aws iam get-role`, `aws iam list-attached-role-policies`, `aws iam get-account-authorization-details`, `aws iam generate-service-last-accessed-details`, `aws accessanalyzer list-findings-v2`
- **What exists in an account or organization, with its tags.** `aws organizations list-accounts`, `aws account get-alternate-contact`, `aws resourcegroupstaggingapi get-resources`
