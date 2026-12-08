# Azure commands for Can this reach that, and by what path

Read-only, each through an Identity `list_identities` returned for that scope.

- **Every layer between two internal ends: routes, network rules, peering and transit, endpoint policies and cluster network policies.** `az network nic show-effective-route-table`, `az network nic list-effective-nsg` (both need an action permission the Reader role lacks: when refused, read `az network route-table list` and `az network nsg list` instead), `az network vnet peering list`, `az network private-endpoint list`, `az network firewall policy rule-collection-group list`. Network Watcher connection troubleshoot sends traffic from an agent: propose it, never run it.
- **DNS records and what each points at.** `az network dns record-set list`
- **Which identity a credential is, and what it can do.** `az account show`
