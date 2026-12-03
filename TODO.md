# Open tickets

## ASSET-142: Add a 25 MB upload size limit

Large uploads are slowing down the service. Reject any asset over 25 MB.

Acceptance criteria:
- `POST /assets` rejects `sizeBytes` greater than 25 MB (26,214,400 bytes).
- The response is a 413 using the shared `sendError` helper, with code `FILE_TOO_LARGE`.
- The error message tells the user the limit.
- Tests cover a file just under, exactly at, and just over the limit.
