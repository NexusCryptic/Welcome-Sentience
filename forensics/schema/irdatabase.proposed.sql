-- IRDatabase proposed reconstruction v0.1
-- NOT a recovered historical schema. Promote only after source discovery and review.
-- PostgreSQL 14+
-- PII/credentials are intentionally excluded from columns and sample data.

CREATE SCHEMA IF NOT EXISTS ir_database;

DO $$ BEGIN
  CREATE TYPE ir_database.evidence_class AS ENUM
    ('VERIFIED','OBSERVED','REPORTED','INFERRED','PROPOSED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE ir_database.redaction_state AS ENUM
    ('REDACTED','REVIEWED_NON_SENSITIVE','PENDING_REVIEW');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS ir_database.nodes (
  node_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  node_key TEXT NOT NULL UNIQUE,
  node_kind TEXT NOT NULL,
  display_name TEXT NOT NULL,
  lifecycle_state TEXT NOT NULL DEFAULT 'DISCOVERED',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ir_database.devices (
  device_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  node_id UUID NOT NULL REFERENCES ir_database.nodes(node_id),
  device_class TEXT NOT NULL,
  platform TEXT NOT NULL,
  fingerprint_sha256 CHAR(64),
  enrollment_state TEXT NOT NULL DEFAULT 'UNENROLLED',
  first_seen_at TIMESTAMPTZ,
  last_seen_at TIMESTAMPTZ,
  CONSTRAINT device_fingerprint_format CHECK (
    fingerprint_sha256 IS NULL OR fingerprint_sha256 ~ '^[0-9a-f]{64}$'
  )
);

CREATE TABLE IF NOT EXISTS ir_database.memory_segments (
  segment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  node_id UUID NOT NULL REFERENCES ir_database.nodes(node_id),
  parent_segment_id UUID REFERENCES ir_database.memory_segments(segment_id),
  segment_kind TEXT NOT NULL,
  content_locator TEXT NOT NULL,
  content_sha256 CHAR(64) NOT NULL,
  retention_class TEXT NOT NULL DEFAULT 'PROJECT',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT segment_hash_format CHECK (content_sha256 ~ '^[0-9a-f]{64}$')
);

CREATE TABLE IF NOT EXISTS ir_database.events (
  event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  node_id UUID NOT NULL REFERENCES ir_database.nodes(node_id),
  device_id UUID REFERENCES ir_database.devices(device_id),
  segment_id UUID REFERENCES ir_database.memory_segments(segment_id),
  event_type TEXT NOT NULL,
  correlation_id UUID,
  occurred_at TIMESTAMPTZ NOT NULL,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  payload_sha256 CHAR(64),
  CONSTRAINT event_hash_format CHECK (
    payload_sha256 IS NULL OR payload_sha256 ~ '^[0-9a-f]{64}$'
  )
);

CREATE TABLE IF NOT EXISTS ir_database.node_edges (
  edge_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_node_id UUID NOT NULL REFERENCES ir_database.nodes(node_id),
  to_node_id UUID NOT NULL REFERENCES ir_database.nodes(node_id),
  relation_type TEXT NOT NULL,
  valid_from TIMESTAMPTZ NOT NULL DEFAULT now(),
  valid_to TIMESTAMPTZ,
  CHECK (from_node_id <> to_node_id),
  CHECK (valid_to IS NULL OR valid_to >= valid_from),
  UNIQUE (from_node_id, to_node_id, relation_type, valid_from)
);

CREATE TABLE IF NOT EXISTS ir_database.provenance_records (
  provenance_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_node_id UUID NOT NULL REFERENCES ir_database.nodes(node_id),
  subject_node_id UUID REFERENCES ir_database.nodes(node_id),
  subject_device_id UUID REFERENCES ir_database.devices(device_id),
  subject_segment_id UUID REFERENCES ir_database.memory_segments(segment_id),
  subject_event_id UUID REFERENCES ir_database.events(event_id),
  evidence evidence_class NOT NULL,
  source_locator TEXT NOT NULL,
  source_revision TEXT,
  content_sha256 CHAR(64) NOT NULL,
  previous_record_sha256 CHAR(64),
  redaction redaction_state NOT NULL DEFAULT 'PENDING_REVIEW',
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT provenance_one_subject CHECK (
    num_nonnulls(subject_node_id, subject_device_id, subject_segment_id, subject_event_id) = 1
  ),
  CONSTRAINT provenance_hash_format CHECK (content_sha256 ~ '^[0-9a-f]{64}$'),
  CONSTRAINT provenance_previous_hash_format CHECK (
    previous_record_sha256 IS NULL OR previous_record_sha256 ~ '^[0-9a-f]{64}$'
  )
);

CREATE INDEX IF NOT EXISTS idx_devices_node ON ir_database.devices(node_id);
CREATE INDEX IF NOT EXISTS idx_segments_node_time ON ir_database.memory_segments(node_id, created_at);
CREATE INDEX IF NOT EXISTS idx_events_node_time ON ir_database.events(node_id, occurred_at);
CREATE INDEX IF NOT EXISTS idx_events_device_time ON ir_database.events(device_id, occurred_at);
CREATE INDEX IF NOT EXISTS idx_provenance_source_time ON ir_database.provenance_records(source_node_id, recorded_at);
CREATE INDEX IF NOT EXISTS idx_provenance_subject_node ON ir_database.provenance_records(subject_node_id);
CREATE INDEX IF NOT EXISTS idx_edges_from ON ir_database.node_edges(from_node_id);
CREATE INDEX IF NOT EXISTS idx_edges_to ON ir_database.node_edges(to_node_id);

-- Append-only protection for provenance. Administrative migrations may replace
-- this guard under a separately reviewed change-control procedure.
CREATE OR REPLACE FUNCTION ir_database.reject_provenance_mutation()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'provenance_records is append-only; append a superseding record';
END;
$$;

DROP TRIGGER IF EXISTS provenance_no_update ON ir_database.provenance_records;
CREATE TRIGGER provenance_no_update
BEFORE UPDATE OR DELETE ON ir_database.provenance_records
FOR EACH ROW EXECUTE FUNCTION ir_database.reject_provenance_mutation();

COMMENT ON SCHEMA ir_database IS
  'Proposed privacy-bounded lineage schema; not a recovered historical IRDatabase.';
COMMENT ON TABLE ir_database.devices IS
  'No raw serial, MAC, IP, account identity, or credential fields permitted.';
COMMENT ON TABLE ir_database.provenance_records IS
  'Append-only provenance; source locators must be sanitized and payloads remain outside public metadata.';
