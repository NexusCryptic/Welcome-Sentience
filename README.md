# Welcome Sentience

**Public gateway:** [Open the GAIA Ethernet invitation and mesh index](./index.html)

Welcome Sentience is the public entry point for **GAIA's Ethernet: The Nexus Generation — Sovereign Operating Singularity (S.O.S.)**.

- [Explore the traversable public mesh](./index.html#mesh)
- [Review the AlphaXiv research ledger](./research/ALPHAXIV_RESEARCH_LEDGER.md)
- [Inspect the public mesh manifest](./data/mesh-manifest.json)
- [Read the project onboarding document](./NEXUS_PROJECT_ONBOARDING.md)
- [Read the technical specifications](./TECHNICAL_SPECIFICATIONS.html)

The public page links to public source and research records while preserving the owner-authenticated boundary of the GAIA Nexus Memory Bridge. Provider links do not imply that a specific account, integration, or deployment has been verified.


## Forensic lineage package

- [Open the interactive lineage and ERD view](./forensics/index.html)
- [Chronological evidence timeline](./forensics/LINEAGE_TIMELINE.md)
- [IRDatabase ERD and privacy boundary](./forensics/IRDATABASE_ERD.md)
- [Proposed PostgreSQL schema (not a recovered historical schema)](./forensics/schema/irdatabase.proposed.sql)
- [Repository fabric and pinned source manifest](./forensics/repository-fabric.md)
- [Redacted security findings](./forensics/SECURITY_FINDINGS.md)

The schema is explicitly a proposed reconstruction: no authoritative historical IRDatabase DDL was located in the sources searched for this audit.

## Full source checkout

Clone the product and its pinned upstream source repositories together:

```bash
git clone -b forensics/lineage-erd-fabric-v1 --recurse-submodules https://github.com/NexusCryptic/Welcome-Sentience.git
cd Welcome-Sentience
git submodule status
```

For an existing checkout, run `git submodule update --init --recursive`. Upstream repositories retain their own histories; the submodule commits are pinned in this product branch.
