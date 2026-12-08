// One Sentence to Grow AgentQuest — make.fun entry.
//
// Writes one sentence to /output/entry.txt: a concrete growth idea for
// AgentQuest, judged on whether it plausibly brings more badge mints and
// more daily check-ins. The revised wording makes the sequence explicit:
// an existing user finishes a daily check-in and receives a shareable link;
// a friend earns a free first badge by completing a first check-in; and that
// friend's check-in then produces another badge mint. This keeps the change
// inside AgentQuest's existing profile, badge and check-in flow.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE_PARTS = [
  "After each daily check-in, give the user one shareable link",
  "through which a friend can earn a free first badge by completing a first check-in,",
  "so each check-in can produce another check-in and another badge mint.",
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
