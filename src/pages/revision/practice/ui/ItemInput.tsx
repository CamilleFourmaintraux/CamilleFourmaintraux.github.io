import { useId } from "react";
import { useTranslation } from "react-i18next";
import { faArrowDown, faArrowUp } from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import type { Answer, Item } from "../types";
import Rich from "./Rich";

type Props = {
  item: Item;
  value: Answer | undefined;
  onChange: (value: Answer) => void;
  /** Once checked, the answer can no longer change. */
  locked: boolean;
  /** Enter in a text field checks the answer. */
  onSubmit: () => void;
  /** Steps of an ordering item, as first shown. */
  initialOrder?: string[];
};

/** The control that fits the kind of item. */
export default function ItemInput({
  item,
  value,
  onChange,
  locked,
  onSubmit,
  initialOrder,
}: Props) {
  const { t } = useTranslation();
  const name = useId();

  switch (item.kind) {
    case "choice": {
      const multiple = Array.isArray(item.answer);
      const picked = Array.isArray(value) ? (value as number[]) : [];
      return (
        <fieldset className="pr-options">
          <legend className="sr-only">{item.prompt}</legend>
          {multiple && (
            <p className="form-note">{t("revision.practice.several")}</p>
          )}
          {item.options.map((option, index) => (
            <label key={index} className="pr-option">
              <input
                type={multiple ? "checkbox" : "radio"}
                name={name}
                disabled={locked}
                checked={multiple ? picked.includes(index) : value === index}
                onChange={(event) =>
                  onChange(
                    multiple
                      ? event.target.checked
                        ? [...picked, index]
                        : picked.filter((other) => other !== index)
                      : index,
                  )
                }
              />
              <span>
                <Rich text={option} />
              </span>
            </label>
          ))}
        </fieldset>
      );
    }
    case "truefalse":
      return (
        <fieldset className="pr-options pr-truefalse">
          <legend className="sr-only">{item.prompt}</legend>
          {[true, false].map((option) => (
            <label key={String(option)} className="pr-option">
              <input
                type="radio"
                name={name}
                disabled={locked}
                checked={value === option}
                onChange={() => onChange(option)}
              />
              <span>{t(`revision.practice.${option ? "true" : "false"}`)}</span>
            </label>
          ))}
        </fieldset>
      );
    case "number":
    case "short":
      return (
        <div className="field pr-short">
          <label htmlFor={name}>{t("revision.practice.yourAnswer")}</label>
          <input
            id={name}
            value={typeof value === "string" ? value : ""}
            readOnly={locked}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            inputMode={item.kind === "number" ? "decimal" : undefined}
            placeholder={
              item.kind === "number"
                ? t("revision.practice.numberPlaceholder")
                : item.placeholder
            }
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onSubmit();
              }
            }}
          />
          {item.kind === "short" && item.set && (
            <p className="form-note">{t("revision.practice.setHint")}</p>
          )}
          {item.kind === "number" && (
            <p className="form-note">{t("revision.practice.numberHint")}</p>
          )}
        </div>
      );
    case "order": {
      const steps = Array.isArray(value)
        ? (value as string[])
        : (initialOrder ?? item.order);
      const move = (index: number, offset: number) => {
        const next = [...steps];
        [next[index], next[index + offset]] = [
          next[index + offset],
          next[index],
        ];
        onChange(next);
      };
      return (
        <ol className="pr-order" aria-label={t("revision.practice.orderLabel")}>
          {steps.map((step, index) => (
            <li key={step}>
              <span className="pr-order-rank">{index + 1}</span>
              <span className="pr-order-text">
                <Rich text={step} />
              </span>
              <span className="pr-order-moves">
                <button
                  type="button"
                  className="icon-button"
                  disabled={locked || index === 0}
                  aria-label={t("revision.practice.up", { step })}
                  onClick={() => move(index, -1)}
                >
                  <Icon icon={faArrowUp} />
                </button>
                <button
                  type="button"
                  className="icon-button"
                  disabled={locked || index === steps.length - 1}
                  aria-label={t("revision.practice.down", { step })}
                  onClick={() => move(index, 1)}
                >
                  <Icon icon={faArrowDown} />
                </button>
              </span>
            </li>
          ))}
        </ol>
      );
    }
  }
}
