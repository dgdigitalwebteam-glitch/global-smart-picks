# Security Specification — Global Smart Picks Firestore

## 1. Data Invariants
1. **Default Deny**: All paths are denied unless explicitly matched and authorized.
2. **Identity & Email Verification**: All user-scoped reads and writes require `request.auth != null` and `request.auth.token.email_verified == true`.
3. **Owner-Isolated Profiles & Bookmarks**: A user may only access `/users/{userId}` and `/users/{userId}/bookmarks/{guideSlug}` when `request.auth.uid == userId` and `incoming().userId == request.auth.uid`.
4. **PII Isolation (Newsletter)**: `/newsletterSubscribers/{subscriberId}` allows `create` with strict email format/size and server timestamp validation, while `get`, `list`, `update`, and `delete` are strictly restricted to verified admins (`dgdigitalwebteam@gmail.com`).
5. **Immutable Timestamps & Ownership**: `createdAt`, `savedAt`, `uid`, and `userId` are immutable once written; `createdAt`/`savedAt` on create and `updatedAt` on update must equal `request.time`.
6. **Public Publication Boundary**: `/editorialNotes/{noteId}` allows public `get` and `list` ONLY when `resource.data.status == 'published'`. Drafts and all write operations are strictly restricted to `isAdmin()`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing on User Profile**: Authenticated user `uidA` attempts `create` on `/users/uidB` with `uid: "uidB"`. -> **DENIED**.
2. **Unverified Email Write**: Authenticated user with `email_verified: false` attempts `create` on `/users/uidA`. -> **DENIED**.
3. **Shadow Field / Role Injection**: User `uidA` includes `isAdmin: true` or `role: "admin"` on `/users/uidA` create or update. -> **DENIED** (`hasOnly` check).
4. **PII Cross-Read**: User `uidA` attempts `get` on `/users/uidB`. -> **DENIED**.
5. **PII List Scraping (Newsletter)**: Anonymous or standard user attempts `list` on `/newsletterSubscribers`. -> **DENIED**.
6. **Oversized Document ID Poisoning**: User attempts `create` at `/users/uidA/bookmarks/<200-char-invalid-id>`. -> **DENIED** (`isValidId`).
7. **Unbounded Array Injection**: User attempts to write 25 items into `completedSteps` on `/users/uidA/bookmarks/how-to-choose-an-ai-tool`. -> **DENIED** (`size() <= 20`).
8. **Timestamp Forgery**: User submits a backdated `savedAt` or `createdAt` not equal to `request.time`. -> **DENIED**.
9. **Immutable Ownership Tampering**: User attempts `update` on bookmark changing `userId` or `guideSlug` or `savedAt`. -> **DENIED**.
10. **Draft Leak via Public List**: Anonymous or non-admin user queries `/editorialNotes` without `where('status', '==', 'published')`. -> **DENIED**.
11. **Admin Email Spoof (Unverified)**: Attacker creates account with `email: "dgdigitalwebteam@gmail.com"` and `email_verified: false` to write `/editorialNotes`. -> **DENIED**.
12. **Malicious Newsletter Payload**: Oversized (>254 chars) or invalid email string posted to `/newsletterSubscribers`. -> **DENIED**.
