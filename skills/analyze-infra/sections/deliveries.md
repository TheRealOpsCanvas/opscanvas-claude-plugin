Deliveries
A deliveries entry connects a delivery job in this repository's Pipeline to the Connected System it
publishes an artifact to: a package registry, a container registry, or a storage destination. Set
pipelinePath and job as above, kind to the one kind in topology_discover_submit's list that the job
publishes to, and name to the destination's address exactly as the job writes it: the whole image
reference with its tag (ghcr.io/acme/orders-api:1.2), the registry or feed URL, or the bucket
address with its path (s3://shop-storefront-prod/site/). Never cut the address down to a host or a
bucket name, since OpsCanvas derives the destination from the whole address by the kind's own rule.
Where the address uses a variable this repository sets, write the value it sets in its place and
cite the line that sets it; leave a variable set outside this repository as written, never guessed
or left out. A Helm chart pushed to an oci:// address is a container-registry delivery whose address
is the push target with the chart's name after it, as Chart.yaml or the package file names the
chart: helm push orders-1.2.0.tgz oci://registry.example.com/charts publishes to
oci://registry.example.com/charts/orders. A job that syncs a built site or bundle to a bucket, such
as aws s3 sync dist/ s3://<bucket>, is a deliveries entry to that bucket.
