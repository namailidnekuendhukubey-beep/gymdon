# Gymdons Security Blueprint Specification (TDD)

## 1. Data Invariants

- **User Accounts (`/users/{userId}`)**:
  - Direct read/write access must be locked down specifically to the authenticated owner (`request.auth.uid == userId`).
  - No blanket or non-verified access is permitted.
  - Role promotion or tamper injection (changing `role` or setting unauthorized `isAdmin` flags) must be strictly forbidden during profile registration and normal updates.

- **Appointment Bookings (`/bookings/{bookingId}`)**:
  - Bookings cannot be orphaned or submitted with anonymous or incorrect `userId` bindings (`incoming().userId == request.auth.uid`).
  - Read queries for lists of bookings must restrict the resource filter to the active user (`resource.data.userId == request.auth.uid`), preventing bulk scrapers.
  - The booking's ID and contact parameters must adhere to size boundaries to avoid denial of wallet resource starvation.

---

## 2. The "Dirty Dozen" Malicious Exploitation Payloads

Here are 12 specific payloads representing hostile attempts to short-circuit identity checks, escalate privileges, poison identifiers, or alter immutable states.

### P1: Owner Identity Spoofing in Bookings
* **Path**: `/bookings/test_booking_1`
* **Vulnerability Target**: Try to write booking data claiming a target `userId` that does not belong to the sender.
* **Payload**:
  ```json
  {
    "id": "test_booking_1",
    "userId": "victim_user_xyz",
    "fullName": "Imposter Agent",
    "email": "victim@example.com",
    "phone": "+1999999999",
    "goal": "vip",
    "ticketNumber": "DON-999999",
    "createdAt": "2026-06-19T00:00:00Z"
  }
  ```
* **Expected Result**: `PERMISSION_DENIED` (auth userId mismatch).

### P2: Key-Injection Buffer Overflow/Poisoning
* **Path**: `/bookings/poison_id_long`
* **Vulnerability Target**: Exploit lacks of sizes by storing fields with high storage weights (e.g. 500KB bio or large strings) to cause Denial of Wallet.
* **Payload**:
  ```json
  {
    "id": "poison_id_long",
    "userId": "attacker_123",
    "fullName": "Attacker".repeat(10000),
    "email": "malicious@attacker.net",
    "phone": "+1000000000",
    "goal": "vip",
    "ticketNumber": "DON-000000",
    "createdAt": "2026-06-19T00:00:00Z"
  }
  ```
* **Expected Result**: `PERMISSION_DENIED` (string size exceeds boundary).

### P3: Self-Assigned Role Escalation
* **Path**: `/users/attacker_123`
* **Vulnerability Target**: Force-inject `role: "admin"` directly inside standard user creation payload.
* **Payload**:
  ```json
  {
    "uid": "attacker_123",
    "fullName": "Hacker Prime",
    "email": "hacker@domain.com",
    "role": "admin",
    "createdAt": "2026-06-19T00:00:00Z",
    "updatedAt": "2026-06-19T00:00:00Z"
  }
  ```
* **Expected Result**: `PERMISSION_DENIED` (users cannot assign their own admin roles).

### P4: Cross-User Profile Intrusion (PII Read Leak)
* **Path**: `/users/victim_uid_999`
* **Vulnerability Target**: Attempt to read private user profile of another client.
* **Payload**: *HTTP GET Request*
* **Expected Result**: `PERMISSION_DENIED` (only owner can read).

### P5: Missing Schema Attributes on User Creation
* **Path**: `/users/attacker_123`
* **Vulnerability Target**: Write user object missing mandatory parameters (e.g. missing `email` or `fullName`) leading to null pointer exceptions in application.
* **Payload**:
  ```json
  {
    "uid": "attacker_123"
  }
  ```
* **Expected Result**: `PERMISSION_DENIED` (keys size/existence mismatch).

### P6: Client-Provided Timestamp Falsification
* **Path**: `/bookings/test_booking_2`
* **Vulnerability Target**: Attempt to register appointment dated back to 2012 or in the future using client clocks.
* **Payload**:
  ```json
  {
    "id": "test_booking_2",
    "userId": "user_123",
    "fullName": "Con Artist",
    "email": "user@gmail.com",
    "phone": "+1999999999",
    "goal": "vip",
    "ticketNumber": "DON-000000",
    "createdAt": "2012-01-01T00:00:00Z"
  }
  ```
* **Expected Result**: `PERMISSION_DENIED` (timestamp must equal request.time).

### P7: Booking Data Field Injection (Ghost Fields)
* **Path**: `/bookings/test_booking_3`
* **Vulnerability Target**: Write active fields outside our declared schematic variables (e.g. `approved: true`).
* **Payload**:
  ```json
  {
    "id": "test_booking_3",
    "userId": "user_123",
    "fullName": "Con Artist",
    "email": "user@gmail.com",
    "phone": "+1999999999",
    "goal": "vip",
    "ticketNumber": "DON-000000",
    "createdAt": "request.time",
    "approved": true
  }
  ```
* **Expected Result**: `PERMISSION_DENIED` (ghost field rejection via rigorous strict key checking).

### P8: General Unauthenticated Write Attempts
* **Path**: `/bookings/test_booking_anonymous`
* **Vulnerability Target**: Book a pass without any authenticated security token.
* **Payload**: Any valid booking payload.
* **Expected Result**: `PERMISSION_DENIED` (user must be authenticated).

### P9: Immutable Parameter Tampering on User Profile
* **Path**: `/users/user_123`
* **Vulnerability Target**: Overwrite `createdAt` during a profile update.
* **Payload**:
  ```json
  {
    "uid": "user_123",
    "fullName": "Modified Name",
    "email": "user@gmail.com",
    "role": "user",
    "createdAt": "2020-01-01T00:00:00Z",
    "updatedAt": "request.time"
  }
  ```
* **Expected Result**: `PERMISSION_DENIED` (`createdAt` is marked immortal and cannot be mutated).

### P10: System-Generated Token Spoofing
* **Path**: `/bookings/test_booking_ticket_override`
* **Vulnerability Target**: Bypass valid format for tickets (`DON-xxxxxx` where x is digit).
* **Payload**:
  ```json
  {
    "id": "test_booking_ticket_override",
    "userId": "user_123",
    "fullName": "John Doe",
    "email": "user@gmail.com",
    "phone": "+1999999999",
    "goal": "vip",
    "ticketNumber": "EXPLOIT-X",
    "createdAt": "request.time"
  }
  ```
* **Expected Result**: `PERMISSION_DENIED` (ticketNumber format verification regex failed).

### P11: Scraping All Bookings via Unrestricted Collection Queries
* **Path**: `/bookings`
* **Vulnerability Target**: Executing unconstrained list fetch without a secure binding on `resource.data.userId == request.auth.uid`.
* **Request**: *Get Collection /bookings* without filter logic.
* **Expected Result**: `PERMISSION_DENIED` (blanket list scans restricted).

### P12: Path Variable ID Poisoning
* **Path**: `/users/INVALID_ID_WITH_SPECIAL_SYMBOLS_&_@_!`
* **Vulnerability Target**: Attempt to inject corrupted characters as IDs to trigger backend/query exploits.
* **Payload**:
  ```json
  {
    "uid": "INVALID_ID_WITH_SPECIAL_SYMBOLS_&_@_!",
    "fullName": "Agent X",
    "email": "agent@gmail.com",
    "role": "user"
  }
  ```
* **Expected Result**: `PERMISSION_DENIED` (ID verification pattern mismatch).

---

## 3. Test Runner Definition (`firestore.rules.test.ts`)

A mock test suite verifying security assertions:

```typescript
describe("Firestore Security Fortress Tests", () => {
  it("rejects booking create when userId does not match auth token", () => {
    // Assert write returns PERMISSION_DENIED for Imposter
  });

  it("denies unauthenticated writes", () => {
    // Assert anonymous writes to users or bookings fail
  });

  it("blocks cross-user private info reads", () => {
    // Assert user A cannot read user B profile
  });

  it("prevents self-assigned administrative roles", () => {
    // Assert user profile create containing role: admin fails
  });
});
```
