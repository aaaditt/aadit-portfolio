/**
 * Splits what he says into pages for the dialogue box: whole sentences, as many as fit in `max`
 * characters; a sentence longer than that is broken between words.
 */
export function pagesOf(text: string, max = 140): string[] {
  const sentences = text.trim().split(/(?<=[.!?])\s+/).filter(Boolean);
  const pages: string[] = [];
  let page = "";
  const push = (piece: string) => {
    if (!page) page = piece;
    else if (page.length + 1 + piece.length <= max) page += ` ${piece}`;
    else {
      pages.push(page);
      page = piece;
    }
  };
  for (const sentence of sentences) {
    if (sentence.length <= max) {
      push(sentence);
      continue;
    }
    let chunk = "";
    for (const word of sentence.split(" ")) {
      if (chunk && chunk.length + 1 + word.length > max) {
        push(chunk);
        chunk = word;
      } else chunk = chunk ? `${chunk} ${word}` : word;
    }
    if (chunk) push(chunk);
  }
  if (page) pages.push(page);
  return pages;
}
