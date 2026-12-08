// One Sentence to Grow AgentQuest — make.fun entry.
//
// Writes one sentence to /output/entry.txt: a concrete growth idea for
// AgentQuest, judged on whether it plausibly brings more badge mints and
// more daily check-ins. The idea: every daily check-in earns one gift link
// that a friend can claim for a free first badge only by making their own
// first check-in, so each check-in recruits a new user whose first two acts
// are a badge mint and a check-in. It is a single change to the existing
// check-in flow, works with AgentQuest's profiles, badges and check-ins as
// they are, and needs nothing outside this file.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Give every daily check-in one gift link that a friend can claim for a free first badge only by making their own first check-in, so each check-in recruits a new user whose first two acts are a badge mint and a check-in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
