import { useContext, type ReactNode } from "react";
import { parseRich, type Piece } from "../rich";
import { MathText } from "./MathText";

function render(pieces: Piece[]): ReactNode[] {
  return pieces.map((piece, index) =>
    typeof piece === "string" ? (
      piece
    ) : piece.kind === "sup" ? (
      <sup key={index}>{render(piece.pieces)}</sup>
    ) : (
      <sub key={index}>{render(piece.pieces)}</sub>
    ),
  );
}

/** Course text, with exponents and indices in a maths course. */
export default function Rich({ text }: { text: string }) {
  const math = useContext(MathText);
  if (!math || !/[\^_]/.test(text)) return <>{text}</>;
  return <>{render(parseRich(text))}</>;
}
