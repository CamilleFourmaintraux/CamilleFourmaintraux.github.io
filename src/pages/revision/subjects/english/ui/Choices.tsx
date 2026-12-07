import { useId } from "react";
import { letter } from "../engine/grade";

type Props = {
  /** Accessible name of the group. */
  label: string;
  count: number;
  value: number | undefined;
  onChange: (value: number) => void;
  disabled?: boolean;
  /** Text after each letter (options of a question). */
  texts?: string[];
  /** Right answer, once revealed. */
  expected?: number;
};

/** Radio buttons drawn as letter chips (A, B, C...) or as option rows. */
export default function Choices({
  label,
  count,
  value,
  onChange,
  disabled,
  texts,
  expected,
}: Props) {
  const name = useId();
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={texts ? "en-options" : "en-letters"}
    >
      {Array.from({ length: count }, (_, index) => {
        const state =
          expected === undefined
            ? ""
            : index === expected
              ? " is-expected"
              : index === value
                ? " is-wrong"
                : "";
        return (
          <label key={index} className={`en-choice${state}`}>
            <input
              type="radio"
              name={name}
              checked={value === index}
              disabled={disabled}
              onChange={() => onChange(index)}
            />
            <span className="en-choice-letter">{letter(index)}</span>
            {texts && <span className="en-choice-text">{texts[index]}</span>}
          </label>
        );
      })}
    </div>
  );
}
