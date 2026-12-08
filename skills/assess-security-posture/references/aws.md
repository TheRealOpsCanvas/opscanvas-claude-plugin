# AWS commands for Security posture

Read-only, each through an Identity `list_identities` returned for that scope.

- **The provider's own security findings.** `aws securityhub get-findings`, `aws guardduty list-findings`
- **Who can do what: roles, policies, bindings, trust and last use.** `aws iam get-role`, `aws iam list-attached-role-policies`, `aws iam get-account-authorization-details`, `aws iam generate-service-last-accessed-details`, `aws accessanalyzer list-findings-v2`
- **Who changed what in the control plane, and when, and how long that record is kept.** `aws cloudtrail lookup-events` (about the last 90 days unless a trail is exported), `aws cloudtrail describe-trails`, `aws cloudtrail get-trail-status`
- **Account-wide security services: threat detection, organization guardrails, key rotation and the security contact.** `aws guardduty list-detectors`, `aws organizations list-policies --filter SERVICE_CONTROL_POLICY`, `aws kms get-key-rotation-status`, `aws account get-alternate-contact --alternate-contact-type SECURITY`
- **Which identity a credential is, and what it can do.** `aws sts get-caller-identity`
