# AWS commands for Can this reach that, and by what path

Read-only, each through an Identity `list_identities` returned for that scope.

- **Every layer between two internal ends: routes, network rules, peering and transit, endpoint policies and cluster network policies.** `aws ec2 describe-network-interfaces`, `aws ec2 describe-route-tables`, `aws ec2 describe-security-groups`, `aws ec2 describe-network-acls`, `aws ec2 describe-vpc-peering-connections`, `aws ec2 describe-transit-gateway-attachments`, `aws ec2 search-transit-gateway-routes`, `aws ec2 describe-vpc-endpoints` (its policy). Reachability Analyzer creates a path and an analysis in the account: propose it, never run it.
- **DNS records and what each points at.** `aws route53 list-hosted-zones`, `aws route53 list-resource-record-sets --hosted-zone-id <id>`
- **Which identity a credential is, and what it can do.** `aws sts get-caller-identity`
