# Google Cloud commands for Incidents, from history to postmortem

Read-only, each through an Identity `list_identities` returned for that scope.

- **Alarms and alert rules, their actions, and their history.** `gcloud monitoring policies list`
- **Traffic, errors, latency and saturation over time.** `gcloud monitoring time-series list`
- **Errors and events in a window.** `gcloud logging read`
- **Who changed what in the control plane, and when, and how long that record is kept.** `gcloud logging read 'logName:"cloudaudit.googleapis.com%2Factivity"'`, `gcloud logging sinks list`
