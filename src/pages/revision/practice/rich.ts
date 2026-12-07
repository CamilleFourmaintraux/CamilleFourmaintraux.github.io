/**
 * Light maths writing for course text, so that formulas read well without a
 * maths library: x^{2} and x^2 for exponents, u_{n} and u_n for indices.
 * Braces can nest: e^{-x^{2}/2}. Everything else is plain text.
 */
export type Piece = string | { kind: "sup" | "sub"; pieces: Piece[] };

/** Index of the brace that closes the one at `start`, or -1. */
function closing(text: string, start: number): number {
  let depth = 0;
  for (let index = start; index < text.length; index++) {
    if (text[index] === "{") depth++;
    else if (text[index] === "}" && --depth === 0) return index;
  }
  return -1;
}

const WORD = /^[\p{L}\p{N}]+/u;

export function parseRich(text: string): Piece[] {
  const pieces: Piece[] = [];
  let plain = "";
  let index = 0;
  while (index < text.length) {
    const char = text[index];
    if (char === "^" || char === "_") {
      const kind = char === "^" ? "sup" : "sub";
      let inner: string | undefined;
      let end = index + 1;
      if (text[index + 1] === "{") {
        const close = closing(text, index + 1);
        if (close > 0) {
          inner = text.slice(index + 2, close);
          end = close + 1;
        }
      } else {
        const word = WORD.exec(text.slice(index + 1));
        if (word) {
          inner = word[0];
          end = index + 1 + word[0].length;
        }
      }
      if (inner !== undefined) {
        if (plain) pieces.push(plain);
        plain = "";
        pieces.push({ kind, pieces: parseRich(inner) });
        index = end;
        continue;
      }
    }
    plain += char;
    index++;
  }
  if (plain) pieces.push(plain);
  return pieces;
}

/** The text as read aloud or searched: "x^{2}" gives "x2". */
export const plainText = (pieces: Piece[]): string =>
  pieces
    .map((piece) =>
      typeof piece === "string" ? piece : plainText(piece.pieces),
    )
    .join("");
