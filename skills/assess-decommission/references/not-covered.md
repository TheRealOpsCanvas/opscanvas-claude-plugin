# What this skill does not cover

- Holding a gate or rolling back during a rollout. These skills act only when asked; they give the
  stop condition and rollback for the practitioner or their deploy tooling to apply.
- Statistical canary analysis. A comparison here is a reading of the metrics, not a test.
- Continuous drift detection. Recommend a scheduled plan in the practitioner's own Pipeline.
- Verifying an approval recorded in another system. Only what the practitioner says is recorded.
- Validating migrated data (row counts, checksums). The practitioner runs and reports those.
- Delivery metrics across teams, and recovery time (`incidents`). Change fail
  rate for one Service from its deploy history is partial. Load or resilience testing, and flag
  state in a third-party feature flag service.
- Applying, rolling back or importing anything. Every change is a proposal.
- Whether a lower Environment costs too much: `assess-cost-efficiency`. Whether
  a restore works: `assess-backup-restore`. Pipeline security:
  `assess-pipeline-supply-chain`.
