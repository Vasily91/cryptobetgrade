# Website traffic snapshot

Use one month of Similarweb worldwide all-traffic Total Visits, as reported for the exact public domain. The public figure is already rounded. Keep unsupported domains missing; do not infer zero, substitute a different domain, or mix sources or report months. Finding no estimate is not a judgment about an operator.

During the monthly update, verify each figure against its domain report, update the period and estimates in `website-traffic.mjs`, and run `node tools/gen-website-traffic.mjs`. Commit both the snapshot and regenerated Analytics HTML. Re-run the generator after an operator roster change. Profile overview cards use the same snapshot automatically and credit the individual report.

The overview change badge is based on the source's same-month Previous Month Change and the direction in its worldwide summary. Keep its changePeriodId aligned with the signed values; if unavailable for the new snapshot, leave the old changePeriodId in place (the badge is hidden). A greater-than figure is kept as a threshold, not an exact result. Country shares and a sparkline require separate verified matching-period data and are not inferred.
