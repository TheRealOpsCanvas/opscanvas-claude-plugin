Report a credential in runtimeAccessSignals only where a practitioner would hold it, together with
the Environment it accesses: an AWS profile (aws-profile, such as AWS_PROFILE or --profile) or a
gcloud configuration (gcp-configuration, such as CLOUDSDK_ACTIVE_CONFIG_NAME or gcloud
--configuration) that a Makefile target, script or runbook documented for operators passes, such as
a Makefile target for operators of shop/prod that runs aws --profile shop-prod, or a role a runbook
tells people to assume. A credential whose evidence establishes no Environment is not reported.
