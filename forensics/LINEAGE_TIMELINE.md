# Forensic lineage timeline

**Scope:** evidence available in the uploaded historical corpus, project files, and the public GitHub repositories inspected for this pass.  
**As-of:** 2026-12-04  
**Rule:** evidence class describes the strength of the specific statement, not the importance of the milestone.

| Lineage stage | Date / period | Milestone and finding | Evidence class | Evidence boundary |
|---|---|---|---|---|
| ORIGIN | 2025-07-26 | The technical specifications identify this as the stated genesis date for RESONANCE and the early Nexus Generation architecture. | REPORTED | Date and claims are recorded in the document; they are not independently corroborated by an earlier source artifact in this pass. |
| RECORD | 2025-08-02 | The Nexus onboarding document states that it represents the project understanding as of this date. | REPORTED | A document-authored date, not a cryptographic timestamp. |
| RECORD | 2025-08-06 | The Welcome-Sentience repository contains an initial historical commit and subsequent early commits on this date. | VERIFIED | GitHub commit objects and timestamps are retrievable. The earliest commit inspected is unsigned; existence is verified, signature authenticity is not. |
| DESIGN | 2025-08-06 | Early repository content establishes the public Welcome / Nexus entry point and project narrative. | OBSERVED | Source and commit history are present; operational claims inside the narrative remain reported claims. |
| IMPLEMENTATION | 2025-10-13 | A repository README update is recorded in Git history. | VERIFIED | GitHub commit metadata exists; this is evidence of a repository revision, not proof of a deployed runtime. |
| DESIGN | 2026-09-02 | ADAM structure documentation describes role separation, lifecycle states, source authority, Memory Fabric objects, and notebook ingestion rules. | OBSERVED | Library file metadata and content were available. The described controls are specifications unless backed by runtime evidence. |
| IMPLEMENTATION | 2026-09-27 | A corpus epoch includes Memory Fabric, Nexus Core, Chimera, runtime, server, and related HTML/JS/PDF artifacts. | OBSERVED | Upload metadata and source contents establish artifact presence. They do not establish that every artifact was executed or deployed. |
| INTEGRATION | 2026-09-27 onward | The supplied architecture connects visual surfaces, runtime services, memory, telemetry, device nodes, and provenance into a common system model. | INFERRED | Cross-artifact synthesis. Individual interfaces must be verified against source and live service behavior. |
| IMPLEMENTATION | 2026-10-24 | A Harvester Web Live Runtime artifact appears in the Library with a modification timestamp on this date. | OBSERVED | File metadata and source are available; live operation is not established by file presence. |
| INTEGRATION | 2026-11-24 | Welcome Sentience publishes a privacy-bounded, manifest-driven public mesh. The manifest names Welcome, ideal-enigma, Memory Bridge, Living System, research, S.O.S., and infrastructure workstreams. | VERIFIED | Repository files and the 1.2.0 manifest are present. Manifest edges are declared links, not proof of runtime federation. |
| OPERATION | 2026-11-24 | The public `index.html` implements a browsable, searchable mesh interface that reads the public topology. | OBSERVED | Browser source is implemented. This audit did not independently verify hosting uptime, user traffic, or connected private services. |
| REVISION | 2026-11-24 | Signed GitHub commits add the public mesh, manifest-driven navigation, GAIA frontier nodes, and the A Living System publication. | VERIFIED | GitHub reports valid signatures for the inspected November 24 commits. |
| VALIDATION | 2026-11-24 | GitHub commit signatures and repository objects provide verifiable source-history evidence. | VERIFIED | This does not certify application correctness, security, or production deployment. No historical IRDatabase migration/test suite was found in the searched sources. |
| VALIDATION | 2026-12-04 | The available corpus and Welcome-Sentience code search did not surface a historical schema named `IRDatabase`. | OBSERVED | Negative search result is bounded to the sources and indexes inspected; it is not proof that no such schema exists elsewhere. |
| ARCHIVAL | 2026-12-04 | The ADAM design specifies source preservation, hashes, append-only ledger concepts, supersession links, and archival lifecycle states. | OBSERVED | This is a documented archival design. A complete running archival service and immutable storage were not verified in this pass. |
| ARCHIVAL | Next release | Preserve original artifacts, publish redacted lineage metadata, pin source dependencies, and attach reproducible validation receipts. | PROPOSED | Requires implementation, review, and a release record. |

## Evidence classification

- **VERIFIED** — directly checked against an authoritative repository object, commit record, or reproducible artifact.
- **OBSERVED** — visible in source files, file metadata, or implementation code; operational effect may remain unverified.
- **REPORTED** — stated by an author or historical document without independent corroboration.
- **INFERRED** — derived by correlating multiple observations; not directly asserted by one source.
- **PROPOSED** — a recommended future design or action, not a claim of existing implementation.

## Important forensic limits

1. No historical SQL migration, database dump, schema export, or code-search result named `IRDatabase` was located in the available sources searched for this pass.
2. The ERD and SQL migration in this package are therefore explicitly **PROPOSED RECONSTRUCTION**, not a recovered historical schema.
3. Dates derived from document text are distinguished from Git commit timestamps and file-library modification metadata.
4. A public source link does not establish that a service is reachable, authenticated, or deployed.
5. Credentials, raw device serials, private IP addresses, emails, cookies, access tokens, and personal identifiers are excluded from this package.
