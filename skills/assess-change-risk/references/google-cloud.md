# Google Cloud commands for Change risk

Read-only, each through an Identity `list_identities` returned for that scope.

- **Who changed what in the control plane, and when, and how long that record is kept.** `gcloud logging read 'logName:"cloudaudit.googleapis.com%2Factivity"'`, `gcloud logging sinks list`
- **Backups, snapshots, their age, retention and failed jobs.** `gcloud sql backups list`
