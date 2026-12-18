+++
title = "Research"
description = "What we found studying backup tooling: the gap between backing up and proving recovery."
+++


Most organisations are confident they can recover. Far fewer actually do.

| Finding | Source |
| --- | --- |
| 90% of organisations say they can recover from a cyber incident; 28% of ransomware victims fully recovered their data | [Veeam Data Trust and Resilience Report 2026](https://www.veeam.com/company/press-release/veeam-report-reveals-a-market-wide-shift-from-recovery-confidence-to-proven-data-resilience-amid-ransomware-threats-and-ai-adoption.html) |
| 72% of small and mid-sized businesses performed no restore in 2025 | [Keepit annual data report, via Channel Insider](https://www.channelinsider.com/security/keepit-annual-data-report-2026/) |
| Backup repositories were targeted in 96% of ransomware attacks | [Veeam Ransomware Trends Report 2024](https://veeam.com/analyst-reports/2024-ransomware-trends-report_wp.pdf) |

## The verification ladder

Each level proves something the level below cannot. Most teams stop at the first two.

1. **Job status.** Bytes moved. Proves nothing about restorability.
2. **Storage checksums.** Catches bit rot and truncated uploads.
3. **Structural consistency.** Every snapshot's chunks exist and the index agrees with the data.
4. **Full cryptographic read.** Every chunk downloaded, decrypted and re-hashed.
5. **Restore test.** Data restored to scratch and compared with what was backed up.
6. **Recoverability test.** The workload actually starts from the backup.
7. **Application checks and measured RTO.** Queries return what they should, within the time the business needs.
8. **Cleanliness.** The restore point predates the attacker.
