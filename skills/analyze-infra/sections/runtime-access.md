Runtime access
Report two different things, and keep them apart. pipelineIdentities is the identity each deploy job
or deploy script in this repository's Pipelines authenticates to the cloud as. runtimeAccessSignals
is a credential a practitioner holds to operate an Environment, such as a profile or role this
repository's scripts or runbooks pass for people to use. The test is who holds it: a role a job
assumes, or a profile a job writes for itself, is the job's identity and never a credential.
Preserve each declared value exactly.
The identity a workload runs as is neither: it is that Instance's runsAs (see Service Instances).
