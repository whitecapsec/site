+++
title = "Trust"
description = "How we build, sign and secure our tools, and how to report a vulnerability."
+++
## Report a vulnerability

Email **security@whitecapsec.com** with the details and, if you can, a way to reproduce it. Please do not open a public issue for a security problem. We will acknowledge your report, keep you informed while we fix it, and credit you in the advisory unless you ask us not to.

Our machine-readable contact is at [/.well-known/security.txt](/.well-known/security.txt).

## How backdrill is built to be safe

- **Read-only credentials.** Backups are an attacker's first target; the drill runner must not become a way to delete them.
- **Secrets stay out of records.** They travel only through the child process environment, and repository locations are reduced to backend and host plus a fingerprint before being logged or signed.
- **Restored data is untrusted.** It lands in a private `0700` directory that is deleted after each drill; checks refuse to follow symlinks and read only regular files.
- **Timeouts kill whole process groups**, so a check cannot leave work running.
- **Evidence has stated limits.** A signature proves who said something, not that it is true. The hash chain catches edited or removed past runs; anchoring to write-once storage or a Rekor transparency log catches deleted recent ones.

## Releases

Every release tag produces static binaries with SHA-256 checksums. Signatures, an SBOM and build provenance are added before the 1.0 release.
