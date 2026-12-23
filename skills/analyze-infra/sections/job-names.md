Wherever an entry below names a job (job in triggers, deployments, builds, deliveries and
pipelineIdentities), A job is named `<stage> / <job>` when its CI system groups jobs into stages
(Azure Pipelines, GitLab CI): the stage's name, a space, a slash, a space, then the job's name, each
exactly as the file declares it (`DeployProd / deploy`). Azure Pipelines: the stage is the `stage:`
identifier, not its `displayName`; the job is the `job:` or `deployment:` identifier, not its
`displayName`. GitLab CI: the stage is the value of the job's `stage:` key; the job is the job's
top-level key. Use the same string for the same job in every entry that names it. Two stages that
each declare a job of the same name are two jobs, reported as two entries. A job in a CI system
without stages (GitHub Actions) is named by the job id alone, and its name is never prefixed. A job
the file declares no stage for is named by the job alone.
