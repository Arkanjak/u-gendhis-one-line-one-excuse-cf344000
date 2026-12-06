// One Line, One Excuse — a single-sentence excuse for a game studio
// delaying its biggest game yet again. The entry is the printed line:
// one sentence, at most 200 characters, nothing else.

const excuse =
  "We delayed our biggest game yet again after realising the final level was just the tutorial wearing a fake moustache.";

if (excuse.length > 200) {
  throw new Error(`excuse is ${excuse.length} characters, over the 200 limit`);
}

console.log(excuse);
