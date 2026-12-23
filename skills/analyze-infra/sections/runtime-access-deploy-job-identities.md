For each deploy job, report the identity it acts as in pipelineIdentities with its Pipeline and job,
whether or not the job names an Application or Environment: set pipelinePath to this repository's
own Pipeline the job belongs to and job to the job's name, as deployments entries name theirs, and
kind and value to the identity: an AWS role (aws-role, such as role-to-assume on
aws-actions/configure-aws-credentials or --role-arn), a GCP service account (gcp-service-account,
such as service_account on google-github-actions/auth or --impersonate-service-account), an Azure
service principal (azure-service-principal, such as client-id on azure/login or az login
--service-principal -u), or an Azure managed identity (azure-managed-identity, az login --identity
--username with its client id or resource id). A credential name is never a pipelineIdentities
entry.
Where a deploy job writes a profile for itself and then uses it, such as a step that writes a
[profile deployer] block with role_arn into its own AWS config and then runs with AWS_PROFILE:
deployer, the job's identity is the role that profile assumes: report that role in
pipelineIdentities, citing the line that sets it, and do not report deployer as a credential.
