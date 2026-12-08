# AWS commands for Find drift and bring it back into code

Read-only, each through an Identity `list_identities` returned for that scope.

- **What exists in an account or organization, with its tags.** `aws organizations list-accounts`, `aws account get-alternate-contact`, `aws resourcegroupstaggingapi get-resources`
- **Who changed what in the control plane, and when, and how long that record is kept.** `aws cloudtrail lookup-events` (about the last 90 days unless a trail is exported), `aws cloudtrail describe-trails`, `aws cloudtrail get-trail-status`
