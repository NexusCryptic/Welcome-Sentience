# Welcome Sentience — repository fabric

## Canonical product model

Welcome Sentience is the product root and public gateway. It owns the integration contract, public mesh manifest, product navigation, documentation, and release evidence. It does not absorb upstream source histories by copying arbitrary project folders into one branch.

## Repository graph

```text
                         Welcome-Sentience
                        /       |        \
                       /        |         \
              ideal-enigma   Gaia-The-    Living System
              (UNIOMNI)      Nexus-Gen.   (in-repo module)
                   \           /              |
                    \         /               |
                    NEXUS INTEGRATION SPINE    |
                              |                |
                       Memory Fabric / IRDatabase
                              |
                      Events + Provenance
                              |
                     Validation / Release Gate
                              |
                       Packaged Product
```

## Verified repository pins

| Source | Observed branch head | Integration role |
|---|---|---|
| [NexusCryptic/Welcome-Sentience](https://github.com/NexusCryptic/Welcome-Sentience) | `c8a83865720fcaa2a4ec521a0dd138426f370e73` | Canonical product root |
| [machackabook/ideal-enigma](https://github.com/machackabook/ideal-enigma) | `3fb3deb3bfae6eb72e271468f8ed480d89945539` | UNIOMNI source/runtime |
| [machackabook/Gaia-The-Nexus-Generation](https://github.com/machackabook/Gaia-The-Nexus-Generation) | `6b87a82c129a547093b04f1d64a6a3304606d780` | GAIA engineering workstream |

The pins record the branch heads observed during this audit; they are not immutable guarantees that upstream branches will remain unchanged. The JSON manifest records them for reproducibility.

## Integration policy

1. Keep upstream repositories independently versioned and preserve their Git histories.
2. Treat Welcome Sentience as the product composition layer.
3. Integrate source through explicit package APIs or pinned Git submodules only after license, build, and interface review.
4. Prefer generated adapters and contract tests over source duplication.
5. Record every dependency as repository, commit, license status, API contract version, build status, and provenance.
6. Never make a provider homepage, project URL, or public mesh edge imply a live service connection.
7. Do not merge upstream default branches automatically. Use reviewable pull requests and ADAM Observe → Propose → Validate → Approve → Promote gates.

## Current limitation

The two upstream repository heads were retrieved successfully and are now linked under `modules/` as Git submodules, pinned to those exact commits. Their full build contracts, license files, and runtime tests have not yet been audited in this pass. The submodules preserve upstream histories and make source checkouts reproducible; they do not yet establish a unified executable build or prove API compatibility.
