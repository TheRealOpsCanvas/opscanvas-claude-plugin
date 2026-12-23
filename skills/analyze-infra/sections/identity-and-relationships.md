Identity and relationships
Preserve declared names, capitalization, identifiers, and values exactly. Keep logical software
identity distinct from deployment identity. Preserve deployedName exactly when it differs from the
logical name.
An Environment is a running instance of one Application. A Service Instance corresponds to a logical
Service owned by that same Application, implemented here or elsewhere. Return the relationships
established by this repository, naming what they reference as the evidence names it. OpsCanvas
applies complete cross-hierarchy constraints after cross-repository reconciliation.
A Service, Pipeline, or repository this repository references but does not itself establish is still
reported, named exactly as this repository names it: do not drop a relationship, and do not
fabricate the referenced entity's own identity. OpsCanvas resolves the name against what other
repositories have established, in whatever order they are scanned.
