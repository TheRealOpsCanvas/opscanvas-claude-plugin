Where a deploy names its identity through a variable this repository itself sets, such as an export,
a job or environment variables block, or a var file, report the value it resolves to, citing both
the line that uses the variable and the line that sets it, and one entry per job or Environment
where they set it differently. Follow each variable the repository sets until you reach one it does
not, through shell indirection (${!ref}) and through names built from a job's matrix, name, or
Environment: a job with TIER set to BLUE that sets TARGET_ACCOUNT from the variable named
ACCOUNT_FOR_${TIER} names ${ACCOUNT_FOR_BLUE}, not ${TARGET_ACCOUNT}, citing the line that builds
the name and the line that sets the part it is built from, since OpsCanvas reads a built name only
where both are cited. Where the variable or secret is set outside this repository, such as a CI
secret or a project or group variable, report the value exactly as written, references included,
never guessed, and never a value you read yourself: OpsCanvas reads a plain CI variable from the CI
system that sets it when you submit, through an identity the practitioner approved, and never a
secret. One it cannot read names no identity, so it is reported back as dropped, set outside the
files you read. Where the job runs under its CI system's own deployment environment (a GitHub
Actions job's environment:, a GitLab CI job's environment: name), set ciEnvironment to that name
exactly as the job writes it, since a variable can hold a different value in each; it is not an
OpsCanvas Environment. Do not run a command or call an API to read a variable's value.
A federated CI login, such as a GitHub Actions job with id-token: write exchanging an OIDC token, is
how a job obtains an identity, not an identity of its own: report the role, service account, or
service principal it assumes as that job's identity, and nothing for the exchange itself.
