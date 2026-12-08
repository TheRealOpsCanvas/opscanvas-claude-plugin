# Google Cloud commands for Backup and restore

Read-only, each through an Identity `list_identities` returned for that scope.

- **Backups, snapshots, their age, retention and failed jobs.** `gcloud sql backups list`
- **Restores that were actually run, and how long they took.** `gcloud sql operations list`
- **Who can do what: roles, policies, bindings, trust and last use.** `gcloud projects get-iam-policy`, `gcloud recommender recommendations list --recommender=google.iam.policy.Recommender`
- **Alarms and alert rules, their actions, and their history.** `gcloud monitoring policies list`
