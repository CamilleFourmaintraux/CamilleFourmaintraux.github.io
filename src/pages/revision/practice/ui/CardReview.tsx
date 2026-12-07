import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  faCheck,
  faEye,
  faRotateLeft,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import type { Card } from "../types";
import Rich from "./Rich";

/** Most cards in one session. */
const SESSION = 20;

type Props = {
  /** Cards due when the session starts. */
  cards: Card[];
  chapterTitle: (id: string) => string;
  onReview: (card: Card, known: boolean) => void;
  backTo: string;
};

/** Flashcards: think of the answer, show it, say if you knew it. */
export default function CardReview({
  cards,
  chapterTitle,
  onReview,
  backTo,
}: Props) {
  const { t } = useTranslation();
  // The session keeps the cards it started with.
  const [session] = useState(() => cards.slice(0, SESSION));
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [known, setKnown] = useState(0);

  if (session.length === 0)
    return (
      <div className="pr-summary">
        <p className="pr-score">{t("revision.practice.cardsNone")}</p>
        <Link to={backTo} className="button">
          {t("revision.practice.back")}
        </Link>
      </div>
    );

  if (index >= session.length)
    return (
      <div className="pr-summary">
        <p className="pr-score">
          {t("revision.practice.cardsDone", { known, total: session.length })}
        </p>
        <Link to={backTo} className="button button-primary">
          {t("revision.practice.back")}
        </Link>
      </div>
    );

  const card = session[index];
  const answer = (value: boolean) => {
    onReview(card, value);
    if (value) setKnown(known + 1);
    setShown(false);
    setIndex(index + 1);
  };

  return (
    <div className="pr-player">
      <div className="pr-progress">
        <span className="rv-meter" aria-hidden="true">
          <span style={{ transform: `scaleX(${index / session.length})` }} />
        </span>
        <span>
          {t("revision.practice.cardStep", {
            index: index + 1,
            total: session.length,
          })}
        </span>
      </div>
      <article className="pr-card" aria-live="polite">
        <p className="pr-card-chapter">
          <Rich text={chapterTitle(card.chapter)} />
        </p>
        <h2 className="pr-prompt">
          <Rich text={card.front} />
        </h2>
        {shown && (
          <div className="pr-card-back">
            <p>
              <Rich text={card.back} />
            </p>
            {card.code && (
              <pre className="pr-code">
                <code>{card.code}</code>
              </pre>
            )}
          </div>
        )}
      </article>
      <div className="page-actions">
        {shown ? (
          <>
            <button
              type="button"
              className="button"
              onClick={() => answer(false)}
            >
              <Icon icon={faRotateLeft} />
              {t("revision.practice.cardAgain")}
            </button>
            <button
              type="button"
              className="button button-primary"
              onClick={() => answer(true)}
            >
              <Icon icon={faCheck} />
              {t("revision.practice.cardKnown")}
            </button>
          </>
        ) : (
          <button
            type="button"
            className="button button-primary"
            onClick={() => setShown(true)}
          >
            <Icon icon={faEye} />
            {t("revision.practice.cardShow")}
          </button>
        )}
      </div>
    </div>
  );
}
