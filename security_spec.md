# Firestore Security Specification — Rupesh Jewellers

## 1. Data Invariants
1. **Public Catalogue Isolation**: Only `categories` with `active == true` and `products`, `reviews` with `published == true` (plus `banners` with `active == true`) are readable by public storefront visitors. Unpublished drafts are readable only by verified admins.
2. **Enquiry PII Protection**: `enquiries` contain customer `fullName`, `phone`, and `message`. Public visitors may only `create` an enquiry with `status == 'new'` and server timestamps (`request.time`); they can never `get`, `list`, `update`, or `delete` any enquiry.
3. **Admin RBAC Integrity**: Only verified users (`email_verified == true`) matching the bootstrapped owner email or present in `/admins/{uid}` may manage CMS content (`products`, `categories`, `banners`, `reviews`, `meta`) or read/update/delete `enquiries`.
4. **Immutable Creation Timestamps**: `createdAt` is locked at creation (`request.time`) and cannot be altered on updates (`incoming().createdAt == existing().createdAt`).
5. **Strict Key & Size Enforcement**: Every collection enforces `keys().hasAll(...)` and `keys().hasOnly(...)` on create, `diff(existing()).affectedKeys().hasOnly(...)` on update, and `.size()` limits on all strings and arrays.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with `PERMISSION_DENIED`)
1. **Unauthenticated Product Write**: Anonymous client tries to `create` `/products/fake-ring`.
2. **Non-Admin Product Update**: Regular signed-in user (not admin) tries to `update` `/products/item-1`.
3. **Shadow Field Injection on Enquiry**: Public visitor submits enquiry with extra field `isAdminApproved: true`.
4. **Enquiry Status Forgery on Create**: Public visitor submits enquiry with `status: 'resolved'` instead of `'new'`.
5. **PII Scraping (`enquiries` list)**: Non-admin user tries to `list` `/enquiries`.
6. **PII Direct Read (`enquiries` get)**: Non-admin user tries to `get` `/enquiries/enq-1`.
7. **Unpublished Draft List Scraping**: Public visitor tries to `list` `/products` without `where('published', '==', true)`.
8. **ID Poisoning**: Client attempts to create `/enquiries/` with a 300-character or `$invalid!` document ID.
9. **String Overflow / Denial of Wallet**: Public visitor submits enquiry with a 5,000-character `message` (> 1500 limit).
10. **Client Timestamp Tampering**: Client submits enquiry with backdated `createdAt` instead of `request.time`.
11. **Self-Assigned Admin Escalation**: Regular signed-in user tries to write `/admins/{theirUid}`.
12. **Unverified Email Spoofing**: User with `email_verified: false` matching admin email tries to read `/enquiries`.
