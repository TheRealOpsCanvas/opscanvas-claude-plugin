Keep coreInfraSignals for Execution Surfaces only. Do not put ordinary declared resources there.
Set scope to shared when the root serves multiple Applications or provides a common platform, such
as a cluster several Applications deploy to, or application_scoped when the root is one
Application's own, such as a service repository's infra directory declaring the function, plan, or
distribution it deploys onto. A repository that applies its own infrastructure declares it like any
other, and is one that holds infrastructure code.
