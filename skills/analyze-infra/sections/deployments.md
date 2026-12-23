Deployments
A deployments entry connects a deploy job in this repository's Pipeline to the Environment or
Service Instance it deploys. Set pipelinePath to this repository's own Pipeline, job to the
deploying job's name, and target to the Environment or Service Instance it deploys, named exactly as
environments/serviceInstances above name theirs. Set writesState to the path and field the job
writes the running version into, when the job's own script or declaration names one, and null
otherwise; this is never the version value itself, only where a later reader would find it.
A job that deploys Service Instances it names, one by one (a loop over services, a matrix, or a step
for each), is one deployments entry per Instance it names, each targeting that Service Instance;
never one entry targeting their Environment. Target the Environment only where the job deploys it
without naming its Instances, such as applying a root that declares the Environment's resources.
