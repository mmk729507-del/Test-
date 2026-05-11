# Security Specification - MMK Solutions

## Data Invariants
- **leads**: 
    - Publicly writable (create only).
    - Readable, Updatable, and Deletable only by authorized administrators.
    - `createdAt` must be set to the server timestamp on creation and immutable thereafter.
    - `status` must be one of: 'new', 'contacted', 'archived'.
    - String lengths must be bounded to prevent resource exhaustion attacks.
- **admins**:
    - Only readable by existing administrators.
    - Immutable and protected from any client-side writes (Create, Update, Delete).
    - Bootstrap admin: `mmk729507@gmail.com`.

## The Dirty Dozen Payloads

### 1. Unauthorized Read (Leads)
- **Path**: /leads/some-lead-id
- **Actor**: Anonymous User
- **Action**: get
- **Expected**: PERMISSION_DENIED

### 2. Unauthorized List (Leads)
- **Path**: /leads
- **Actor**: Authenticated Non-Admin
- **Action**: list
- **Expected**: PERMISSION_DENIED

### 3. Identity Spoofing (Leads)
- **Path**: /leads/new-id
- **Actor**: Anonymous User
- **Payload**: `{ "fullName": "Attacker", "status": "contacted", "createdAt": "2020-01-01T00:00:00Z" }`
- **Expected**: PERMISSION_DENIED (Must use server timestamp, must start as 'new')

### 4. Shadow Field Injection (Leads)
- **Path**: /leads/new-id
- **Actor**: Anonymous User
- **Payload**: `{ "fullName": "Attacker", ..., "isVerifiedAdmin": true }`
- **Expected**: PERMISSION_DENIED (Strict schema validation)

### 5. Resource Exhaustion (Leads)
- **Path**: /leads/new-id
- **Actor**: Anonymous User
- **Payload**: `{ "brief": "A" * 1048576 }` (1MB string)
- **Expected**: PERMISSION_DENIED (Size constraints)

### 6. Privilege Escalation (Admins)
- **Path**: /admins/my-uid
- **Actor**: Authenticated Non-Admin
- **Action**: create
- **Payload**: `{ "email": "me@attacker.com", "addedAt": "2026-05-10T17:42:37Z" }`
- **Expected**: PERMISSION_DENIED

### 7. Unauthorized Status Transition
- **Path**: /leads/existing-id
- **Actor**: Non-Admin Authenticated User
- **Action**: update
- **Payload**: `{ "status": "archived" }`
- **Expected**: PERMISSION_DENIED

### 8. Admin Self-Deletion Protection
- **Path**: /admins/admin-uid
- **Actor**: Admin User
- **Action**: delete
- **Expected**: PERMISSION_DENIED (Writes restricted to server/console)

### 9. Query Scraping Prevention
- **Path**: /leads
- **Actor**: Authenticated Non-Admin
- **Action**: list (where status == 'new')
- **Expected**: PERMISSION_DENIED

### 10. Temporal Integrity Breach
- **Path**: /leads/existing-id
- **Actor**: Admin
- **Action**: update
- **Payload**: `{ "createdAt": "2020-01-01T00:00:00Z" }`
- **Expected**: PERMISSION_DENIED (Immutability)

### 11. Malformed ID Injection
- **Path**: /leads/VERY_LONG_ID_WITH_SPECIAL_CHARS_!!!!!!!!!!
- **Actor**: Anonymous User
- **Action**: create
- **Expected**: PERMISSION_DENIED (isValidId constraint)

### 12. Invalid Enum Value
- **Path**: /leads/new-id
- **Actor**: Anonymous User
- **Payload**: `{ ..., "solutionArea": "Hacking" }`
- **Expected**: PERMISSION_DENIED (Enum validation)
