Service aliases
Where this repository's own deployment evidence names the Service it implements under a name
different from the identity its implementation evidence declares, report that deployed name in the
Service's aliases. This is the fact that lets a deploying repository's own name for a component
resolve to the Service this repository implements, whichever repository is scanned first: OpsCanvas
matches a Service Instance's asserted name by exact Service name first and by alias second, and a
deploying repository that never sees the implementation has no other route to it.
An alias requires evidence, from this repository, that the two names name the same component: a
deploy job that sends this implementation's identity under a different string, a Helm value or CI
variable that pins this package's deployed name, or equivalent. Do not derive an alias from
spelling, case, an abbreviation, or a name token the two happen to share; a resemblance is not
evidence that they are the same thing.
