# Security findings — redacted

**Scope:** public repository review performed 2026-12-04.  
**Disclosure:** this report intentionally does not reproduce credential values.

## Finding F-001 — plaintext authentication material in public technical specifications

- **Severity:** Critical if the value is active; otherwise High until rotation and verification.
- **Location:** `TECHNICAL_SPECIFICATIONS.html`, LDAP configuration section.
- **Observation:** the public source contains a field labeled as an authentication/passkey value with a literal credential-like value.
- **Evidence class:** VERIFIED — the public repository file was fetched and inspected.
- **Impact:** anyone able to read the public repository may obtain the value. If it is active or reused, it may permit unauthorized access.
- **Immediate response:** revoke or rotate the credential at its issuing system; invalidate related sessions/tokens where applicable; inspect access logs; check for reuse; do not merely delete the visible string.
- **Branch remediation completed:** this review branch replaces the visible value in `TECHNICAL_SPECIFICATIONS.html` with `[REDACTED — retrieve from secret manager]`.
- **Remaining repository remediation:** the credential-like value may still exist in prior Git objects and the base branch history. Rotate/revoke it first; then scan the full repository and coordinate any history rewrite. Move active secrets to a managed secret store.
- **Validation:** confirm the old value is rejected, the replacement is not present in repository search/history where policy requires removal, and the runtime reads secrets from an authorized secret provider.

## Privacy boundary for this package

The ERD and proposed SQL migration contain no raw credentials, emails, phone numbers, IP addresses, serial numbers, MAC addresses, cookies, or personal identifiers. Device fingerprints are represented only as a digest field; production deployments should use keyed/salted identifiers and must not publish raw source identifiers.

## Non-claim

This report does not assert that the exposed value remains active, that unauthorized access occurred, or that any account was compromised. Those points require owner-side rotation and log review.
