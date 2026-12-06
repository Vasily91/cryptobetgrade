import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const doc = JSON.parse(read("data.json"));
const index = JSON.parse(read("complaints-index.json"));
const hero = JSON.parse(read("hero-operator.json"));
const homepage = read("index.html");
const sitemap = read("sitemap.xml");
const worker = read("worker.js");
const cases = doc.operators.flatMap(op => op.complaints);
const statuses = ["open", "closed", "unknown"];
assert.equal(index.totalComplaints, cases.length);
assert.equal(index.items.length, cases.length);
for (const state of statuses) {
  assert.equal(index.statusCounts[state], index.items.filter(c => c.caseState === state).length);
}
assert.equal(statuses.reduce((sum, state) => sum + index.statusCounts[state], 0), cases.length);
for (const status of ["Rejected", "Rejected after operator evidence", "Resolved in operator's favor", "Operator position upheld"]) {
  const casesWithStatus = index.items.filter(c => c.status === status);
  assert.ok(casesWithStatus.length, status);
  assert.ok(casesWithStatus.every(c => c.caseState === "closed"), status);
}
for (const status of ["Open", "Pending", "Unresolved"]) {
  const casesWithStatus = index.items.filter(c => c.status === status);
  assert.ok(casesWithStatus.length, status);
  assert.ok(casesWithStatus.every(c => c.caseState === "open"), status);
}
const ids = new Map(doc.operators.map(op => [op.id, op]));
for (const op of doc.operators) assert.equal(op.complaintStats.ongoing, op.complaints.filter(c => c.caseState === "open").length);
const degen = ids.get("degen-casino");
for (const [retired, active] of [
  ["degen-casino-352-usd-bets-voided-2", "degen-casino-352-usd-bets-voided"],
  ["degen-casino-514-usd-winnings-confiscated", "degen-casino-513-usdt-winnings-confiscated"],
]) {
  assert.equal(index.items.some(c => c.slug === retired), false);
  assert.ok(degen.complaints.some(c => c.slug === active));
  assert.ok(worker.includes(`"/complaints/${retired}": "/complaints/${active}"`));
  assert.ok(!sitemap.includes(`/complaints/${retired}</loc>`));
}
for (const path of ["/complaints", "/research-degen-weak-lines-value-betting", "/research-sharp-player-limits-vs-confiscation", "/sportsbooks/degen-casino/reviews"]) {
  assert.ok(sitemap.includes(`https://cryptobetgrade.com${path}</loc>`));
}
assert.equal(hero.score, Math.max(...doc.operators.map(o => o.score ?? -Infinity)));
assert.equal(hero.score, ids.get(hero.id).score);
for (const id of ["heroScore", "heroMiniScore"]) assert.ok(homepage.includes(`id="${id}">${hero.score.toFixed(1)}<`));
const cards = [...homepage.matchAll(/data-operator="([^"]+)"[\s\S]*?class="trust-score-main"><strong>([\d.]+)</g)];
assert.equal(cards.length, 5);
for (const [, id, score] of cards) assert.equal(Number(score), ids.get(id).score);
assert.ok(cards.every((card, i) => i === 0 || Number(cards[i - 1][2]) >= Number(card[2])));
console.log(`Public data checks passed: ${cases.length} cases, ${index.statusCounts.open} open, ${cards.length} consistent home-page scores.`);
