# Nexora PostgreSQL booking foundation

This directory adds the database foundation only. The current Next.js forms and authentication remain demonstrational; no form is connected, and no production records or sample data are inserted.

- `provision.psql`: one-time creation of `nexora_beauty_salon` and the restricted `nexora_beauty_app` role. Run with `psql` against the `postgres` maintenance database on the authorized local PostgreSQL 18 service, as its administrator. The application password is entered through `psql`'s hidden prompt. Do not pass passwords in command lines.
- `migrations/0001_booking_core.sql`: transactional schema migration with a version ledger, composite foreign keys, reservation exclusion constraints, and role grants. Replaying this migration on the dedicated database does not recreate the schema after the version has been recorded. Provisioning itself intentionally refuses an existing database or role.

Availability queries must check shifts and allocations; a future transactional server layer will validate eligibility and business hours, release allocations when a booking is cancelled or moved, and append its appointment event in the same transaction. The database enforces referential integrity and prevents overlapping active allocations. Use `IRR` or `TOMAN` explicitly for each recorded amount; this schema does not silently convert between units. The application role is for server-side use only and must not be exposed to the browser.

`CREATE DATABASE` cannot run inside a transaction. If provisioning fails, inspect the dedicated database and role as administrator before taking any recovery action; do not rerun provisioning blindly. File Undo removes only the installed files after integrity checks; it never removes the role, schema or database. Back up any populated database before separately planning a database rollback.
