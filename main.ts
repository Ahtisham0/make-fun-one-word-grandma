// One Word From Grandma — the single word our grandma would text about AI.
//
// She calls the chatbot that never stops talking a chatterbox, typed in caps
// the way grandmas type. One word, ten characters, no punctuation, no extra
// text: it lands as her warm, baffled scold of a machine that talks too much.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "CHATTERBOX";

// The file holds exactly the word: no trailing newline, so the gate reads
// 10 characters and the entry stays the smallest text it can be.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD);
