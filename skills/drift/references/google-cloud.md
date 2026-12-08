# Google Cloud commands for Find drift and bring it back into code

Read-only, each through an Identity `list_identities` returned for that scope.

- **What exists in an account or organization, with its tags.** `gcloud projects list`, `gcloud asset search-all-resources`
- **Who changed what in the control plane, and when, and how long that record is kept.** `gcloud logging read 'logName:"cloudaudit.googleapis.com%2Factivity"'`, `gcloud logging sinks list`
