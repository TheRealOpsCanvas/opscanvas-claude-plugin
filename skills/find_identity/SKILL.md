---
name: find_identity
description: "Guides finding or configuring an identity the practitioner has access to but hasn't yet approved, then approving it with add_identity."
---

Work with the practitioner to identify or configure an identity they have access to but that
OpsCanvas has not yet approved. This is most useful for an identity granted through an identity
provider's own SSO that was never locally configured — an AWS account reachable only through
`aws configure sso`, for instance — and so is invisible to OpsCanvas's own local enumeration.

OpsCanvas performs no SSO or entitlement discovery of its own. Use whatever access you already
have independent of OpsCanvas — a shell, a provider's own CLI — to help the practitioner find
or configure the identity in conversation, the same way they would without OpsCanvas involved.

Once you and the practitioner agree on a provider (for example "aws", "azure", "kubernetes",
"github", or "gitlab") and a selector — a non-secret label such as a profile name, a
subscription id, a context name, or a host, never a credential of any kind — call `add_identity`
with that provider and selector.

`add_identity` attempts a live login for what you give it and approves the identity only if that
succeeds; it reports failure and writes nothing otherwise, and is a safe no-op if the identity
turns out to already be approved. It cannot be tricked into approving something that does not
actually authenticate, so there is no need to verify the identity yourself before calling it.
