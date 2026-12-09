// One Sentence to Grow AgentQuest — make.fun entry.
//
// Writes one sentence to /output/entry.txt: a concrete growth idea for
// AgentQuest, judged on whether it plausibly brings more badge mints and
// more daily check-ins. The first version used a shareable check-in gift
// link; blind round 1 ranked it 3065 of 3731, so this revision changes the
// angle: instead of another referral link, AgentQuest becomes the quest
// layer for every Agent ID app, letting any dApp publish a quest whose
// verified completion mints an AgentQuest badge. Partner apps then send
// their users to AgentQuest, and every minted badge advertises the next
// quest, so distribution compounds across the ecosystem.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE_PARTS = [
  "Turn AgentQuest into the quest layer for every Agent ID app:",
  "let any dApp publish a quest whose verified completion mints an AgentQuest badge,",
  "so partner apps send their users to AgentQuest and every badge advertises the next quest.",
];

const SENTENCE = SENTENCE_PARTS.join(" ");

function assertValidSentence(sentence: string): void {
  const characterCount = [...sentence].length;
  const sentenceEndings = sentence.match(/[.!?]/g) ?? [];

  if (
    characterCount < 1 ||
    characterCount > 240 ||
    sentenceEndings.length !== 1 ||
    !sentence.endsWith(".") ||
    sentence !== sentence.trim() ||
    /\s{2,}|[\r\n\t]/.test(sentence)
  ) {
    throw new Error(
      `Invalid entry: expected exactly one sentence of 1-240 characters, got ${characterCount} characters and ${sentenceEndings.length} sentence-ending marks.`,
    );
  }
}

assertValidSentence(SENTENCE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
