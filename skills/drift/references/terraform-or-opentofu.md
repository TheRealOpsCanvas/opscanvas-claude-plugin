# Terraform or OpenTofu commands for Find drift and bring it back into code

Read-only, each through an Identity `list_identities` returned for that scope.

- **What the code declares against what is there.** `plan -lock=false -detailed-exitcode`, never applied: it compares the code with live, including code merged and not yet applied (`plan -refresh-only` compares only state with live). Check the cited code for `ignore_changes`, which hides drift.
