+++
title = "backdrill"
description = "Restore CI for backups: scheduled restore drills with checks, measured RTO and signed, hash-chained recovery evidence."
weight = 1
[extra]
status = "live"
status_label = "v0.5, open source"
+++

Backing up is solved; proving recovery is not. backdrill restores real snapshots on a schedule, checks that the data is actually usable, measures how long it took, and writes signed, hash-chained evidence that an auditor can verify without trusting anyone's dashboard.

It works with **restic, Kopia and Borg 1.x**, using read-only storage credentials.

## What a drill checks

| Check | Catches |
| --- | --- |
| `canary` | The backup ran but captured stale data (a dump step silently failed) |
| `manifest` | Any file whose restored bytes differ from what was on disk at backup time |
| `exists`, `sha256`, `size` | Missing files, corruption, truncated backups |
| `entropy` | Ransomware-encrypted files that were faithfully backed up |
| `postgres` | A dump that does not load; SQL assertions on row counts and more |
| `command` | Anything else: your app's own smoke test |

## Finding a clean point after ransomware

`backdrill cleanpoint` compares consecutive snapshots (ransom notes, mass renames, churn spikes, mass deletions) and samples changed files for readable content that turned into random bytes. It reports the onset, the last clean snapshot and the tainted ones. It narrows the search; drill the clean point before restoring from it.

## Get started

```
cargo install backdrill
backdrill keygen --out /etc/backdrill/runner.key
backdrill init > /etc/backdrill/backdrill.toml
backdrill doctor -c /etc/backdrill/backdrill.toml
backdrill run -c /etc/backdrill/backdrill.toml
```

Prebuilt static Linux binaries, systemd units and Kubernetes manifests are covered in the install guide. The crate is on [crates.io](https://crates.io/crates/backdrill).

The signed evidence formats are specified under [Evidence formats](/attestations/).
