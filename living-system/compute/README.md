# AE.GAIA.KOOPMAN.CATALAN.GRAPH

**Revision:** 1.0.0  
**Status:** source modules, local browser dashboard, automated tests  
**Repository:** NexusCryptic/Welcome-Sentience

## Purpose

This module joins four independently testable layers:

1. **Koopman evidence adapter.** Records the supplied three-window rank-65 and rank-15 comparison. Rank 65 is the stronger analytical candidate on the supplied Fourier dataset. The manifest does not contain a deployable trained predictor, so the adapter is labelled EVIDENCE_ONLY. Optional forecasts may reorder work but cannot remove work.
2. **Catalan C3 router.** Enumerates five binary trees on keys 1, 2, 3. Every tree has in-order traversal [1,2,3]. Each tree receives a disjoint fifth of the global ordinal sequence.
3. **Finite traversal and ARX reconstruction.** Creates a complete affine permutation over a finite work space and implements a reversible 256-bit ARX transform with rotations 7 and 12 and register-shift diffusion.
4. **Receipt graph and ledger.** Hashes canonical segment receipts with SHA-256 and links each receipt to its predecessor. The browser adapter persists records in IndexedDB and exports JSONL.

## Graph topology

Finite candidate space -> seeded affine traversal -> five disjoint Catalan routes -> segment work -> digest computation -> chained receipt -> graph telemetry.

For global ordinal k, route r = k mod 5; local ordinal = floor(k/5). The route sets are disjoint and exhaustive. Segment sizing changes batch boundaries, not ownership.

## Koopman evidence

| Configuration | Mean test RMSE | Mean persistence RMSE | Windows beating baseline |
|---|---:|---:|---:|
| High fidelity, selected rank 65 | 0.03653884 | 0.14481650 | 3 / 3 |
| Compressed, selected rank 15 | 0.27379383 | 0.14481650 | 0 / 3 |

This supports rank 65 as the better analytical candidate for that dataset. It does not establish mining throughput, hash success rate, or a live Koopman runtime. Until a trained model and inference adapter are supplied, the scheduler uses complete round-robin coverage. Forecasts can only reorder already-created segments.

## ARX contract

Four 64-bit registers form a 256-bit state. A round uses modular addition, rotate-left by 7 and 12, XOR, and a fixed register permutation. The identity arxReverse256(arxForward256(x,n),n) === x is tested for multiple round counts.

This is a custom reversible diagnostic permutation. It is not SHA-256, a password KDF, a wallet recovery algorithm, or a substitute for a standardized cryptographic primitive. Reversing it requires the exact transform and parameters; it does not invert a cryptographic hash.

## Receipts

Each receipt commits to job and segment identity; route/tree ID and canonical tree/Dyck encoding; ordinal bounds and candidate count; sampled boundary digests; and Koopman evidence/version and scheduler mode.

The browser ledger appends records to IndexedDB, verifies the previous-hash chain, and exports JSONL. IndexedDB is local browser storage, not a distributed blockchain or legal-signature service. Server-side append-only storage, signed identity, consensus/finality, and external anchoring are separate integrations.

## Blockchain accountability extension boundary

The current implementation provides a locally verifiable SHA-256 receipt chain. It does not yet provide distributed consensus, author identity, trusted time, or legal admissibility. The intended extension path is:

1. Canonicalize each receipt and verify its payload hash.
2. Sign the receipt hash with an authorized Ed25519 identity key (not yet configured).
3. Batch receipt hashes into a Merkle root (not yet implemented).
4. Anchor that root to a selected public or permissioned chain (not yet configured).
5. Have a smart contract validate the published receipt schema and authorization policy (not yet implemented).
6. Preserve identity, timestamp, custody, retention, and jurisdictional records for any later evidentiary use.

A blockchain anchor can make a previously published commitment tamper-evident under the selected chain's consensus assumptions. It does not prove that an AI conclusion is true, that the signer had authority, or that a record is automatically admissible as legal evidence. Those claims require separate technical, organizational, and legal review. Nakamoto (2009) is included in the bibliography as foundational context for proof-of-work chaining and peer-to-peer timestamping, not as proof of this implementation.

## Run

Open index.html through GitHub Pages or a local static web server. Use Run finite audit to process the configured finite range and append receipts. Use Verify ledger to recompute the local receipt chain. Export JSONL for review.

Run automated tests with Node.js 20+:

    node --test living-system/compute/test/engine.test.mjs

The dashboard performs a finite local SHA-256 workload audit. It is not connected to an external cryptocurrency network, does not submit shares, and does not unlock wallets.

## Acceptance invariants

- Exactly five unique C3 trees; each in-order traversal equals [1,2,3].
- Every finite ordinal belongs to exactly one route.
- The affine permutation visits every candidate index exactly once.
- Koopman scheduling cannot discard candidate segments.
- ARX forward/inverse round-trips exactly.
- Receipt payload hashes and predecessor links verify.
- Unavailable model or persistence capabilities are labelled rather than simulated.

The Architect / Nexus / Cryptic News LLC / Project: The Nexus Generation: GaiaSSoul / SERIES: The Nexus of Gaia / ID: 137451921129154222|040592|433855274
