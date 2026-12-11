// One Sentence to Grow AgentQuest — make.fun entry.
//
// Writes one sentence to /output/entry.txt: a concrete growth idea for
// AgentQuest, judged on whether it plausibly brings more badge mints and
// more daily check-ins. The first version used a shareable check-in gift
// link; blind round 1 ranked it 3065 of 3731, so the second version made
// AgentQuest the quest layer for every Agent ID app, letting any dApp
// publish a quest whose verified completion mints a badge. Blind round 2
// ranked that 2149 of 5008, still mid-field, so this final revision
// changes the angle again: every badge itself becomes a claim link for a
// matching starter quest. When a holder shares it, the first friend to
// finish that quest mints the same badge and both unlock the next tier,
// so status can only be kept by recruiting.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE_PARTS = [
  "Make every AgentQuest badge a claim link for a matching starter quest:",
  "when a holder shares it, the first friend to finish that quest mints the same badge and both unlock the next tier,",
  "so status can only be kept by recruiting.",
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
