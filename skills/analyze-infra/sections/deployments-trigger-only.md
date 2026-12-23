A job that only triggers another project's Pipeline to perform a deployment is a triggers entry and
nothing else: never a deployments entry, and never the evidence for an environments or
serviceInstances entry. The Pipeline that actually deploys is the one downstream, on the far end of
the trigger, and its repository reports the Environments and Service Instances it deploys, under the
names its own files use, once that repository is scanned; names guessed here from the trigger job
would be a second identity for each of them. Report an Environment or Service Instance from this
repository only where this repository's own files outside the trigger job establish it, such as the
deployment configuration a delegated deploy reads, and set deployedFrom on it then as above. A
trigger job here still shows that a component this repository implements is deployed, for the
logicalServices entry it implements.
