// Lifecycle is independent of payment; never infer a payout from a closure.
export function caseState(c) {
  if (["open", "closed", "unknown"].includes(c.caseState)) return c.caseState;
  const status = (c.status || "").trim();
  if (/^(closed|resolved|rejected)\b/i.test(status) ||
      /^operator position upheld$/i.test(status) ||
      /^mediation reportedly closed\b/i.test(status) ||
      /^unresolved\s*[—–-]\s*closed\b/i.test(status)) return "closed";
  if (/^(open|pending|unresolved)\b/i.test(status)) return "open";
  return "unknown";
}
