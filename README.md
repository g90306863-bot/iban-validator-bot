# iban-validator-bot

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/g90306863-bot/iban-validator-bot/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/g90306863-bot/iban-validator-bot/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Fast bulk IBAN checksum validator in Node.js for the make.fun bounty
"Fastest Bulk IBAN Checksum Validator in Node".

`main.ts` reads the single `.in` file from `MAKEFUN_INPUT_DIR` (default
`/input`), validates each line as an IBAN (spaces stripped, upper-cased,
length 15-34, pattern `^[A-Z]{2}\d{2}[A-Z0-9]+$`, ISO 13616 mod-97 == 1),
and writes `<CC> VALID` / `<CC> INVALID` (or `XX INVALID`) per line to the
matching `.out` file in `MAKEFUN_OUTPUT_DIR` (default `/output`).

The solver is a single pass over the input bytes: spaces are skipped,
`a-z` are upper-cased in place, and the mod-97 remainder is accumulated
without BigInt, reducing only when it grows large.

Bounty: https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9

Owner: g90306863-bot. Referral: 5jpa7t59. License: MIT.
