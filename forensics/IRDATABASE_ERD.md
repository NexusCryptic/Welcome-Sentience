# IRDatabase — ERD and schema reconstruction

**Status: PROPOSED RECONSTRUCTION — historical schema not located.**

A search of the available historical files and the Welcome-Sentience GitHub code index did not locate an authoritative `IRDatabase` DDL, migration, or schema export. The diagram below is a normalized design derived from the documented Memory Fabric and device/event/provenance architecture. Do not treat it as a recovered production schema.

## Entity relationship diagram

```mermaid
erDiagram
    NODES ||--o{ DEVICES : "hosts / represents"
    NODES ||--o{ MEMORY_SEGMENTS : "owns"
    NODES ||--o{ EVENTS : "emits"
    DEVICES ||--o{ EVENTS : "observed on"
    MEMORY_SEGMENTS o|--o{ EVENTS : "context for"
    MEMORY_SEGMENTS o|--o{ MEMORY_SEGMENTS : "parent of"
    NODES ||--o{ NODE_EDGES : "source node"
    NODES ||--o{ NODE_EDGES : "target node"
    NODES ||--o{ PROVENANCE_RECORDS : "source node"
    NODES o|--o{ PROVENANCE_RECORDS : "subject"
    DEVICES o|--o{ PROVENANCE_RECORDS : "subject"
    MEMORY_SEGMENTS o|--o{ PROVENANCE_RECORDS : "subject"
    EVENTS o|--o{ PROVENANCE_RECORDS : "subject"

    NODES {
      uuid node_id PK
      string node_key UK
      string node_kind
      string display_name
      string lifecycle_state
      timestamptz created_at
      timestamptz updated_at
    }
    DEVICES {
      uuid device_id PK
      uuid node_id FK
      string device_class
      string platform
      string fingerprint_sha256
      string enrollment_state
      timestamptz first_seen_at
      timestamptz last_seen_at
    }
    MEMORY_SEGMENTS {
      uuid segment_id PK
      uuid node_id FK
      uuid parent_segment_id FK
      string segment_kind
      string content_locator
      string content_sha256
      string retention_class
      timestamptz created_at
    }
    EVENTS {
      uuid event_id PK
      uuid node_id FK
      uuid device_id FK
      uuid segment_id FK
      string event_type
      uuid correlation_id
      timestamptz occurred_at
      timestamptz received_at
      string payload_sha256
    }
    NODE_EDGES {
      uuid edge_id PK
      uuid from_node_id FK
      uuid to_node_id FK
      string relation_type
      timestamptz valid_from
      timestamptz valid_to
    }
    PROVENANCE_RECORDS {
      uuid provenance_id PK
      uuid source_node_id FK
      uuid subject_node_id FK
      uuid subject_device_id FK
      uuid subject_segment_id FK
      uuid subject_event_id FK
      string evidence_class
      string source_locator
      string source_revision
      string content_sha256
      string previous_record_sha256
      string redaction_status
      timestamptz recorded_at
    }
```

## Relationship semantics

| Relationship | Cardinality | Meaning |
|---|---:|---|
| Node → Device | 1:N | A logical host/runtime node can register multiple devices. |
| Node → Memory Segment | 1:N | A node owns or emits retained memory segments. |
| Memory Segment → Memory Segment | 1:N | Parent/child segmentation supports bounded archival and supersession. |
| Node → Event | 1:N | Events are attributed to the node that emitted them. |
| Device → Event | 1:N | An event may be associated with an enrolled device. |
| Segment → Event | 1:N | An event may reference the memory segment that supplied its context. |
| Node → Node Edge | 1:N in either role | Typed edges model repository, runtime, host, and service relationships. |
| Provenance → Subject | N:1 | Each provenance record describes exactly one subject: node, device, segment, or event. |

## Privacy and credential boundary

The proposed metadata intentionally excludes raw names of account holders, email addresses, phone numbers, precise location, IP addresses, device serial numbers, MAC addresses, passwords, API keys, OAuth refresh/access tokens, cookies, and private vault paths.

- Device identity uses a salted or keyed fingerprint reference; do not store a raw serial or MAC address.
- Source locators must be sanitized repository paths or public URLs without query-string secrets.
- Credential references belong in a separate secret manager. Store only a non-sensitive opaque reference if absolutely necessary.
- Content is referenced by locator and SHA-256 digest; sensitive payloads stay in encrypted storage outside the public schema.
- Apply field-level access controls, retention limits, and redaction before ingestion.
- A hash is an integrity identifier, not anonymization by itself; low-entropy identifiers must not be hashed unsalted and published.

## Promotion gate

Before calling this schema canonical, locate the original database artifact or approve a migration after: source comparison, migration tests, foreign-key tests, retention review, privacy review, backup/restore test, and signed release receipt.
