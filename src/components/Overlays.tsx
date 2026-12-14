import { useEffect, useState } from "react";
import { sfx } from "../utils/soundFx";

interface MascotDialogueOverlayProps {
  lines: string[] | null;
  onComplete: () => void;
}

export function MascotDialogueOverlay({
  lines,
  onComplete,
}: MascotDialogueOverlayProps) {
  const [idx, setIdx] = useState(0);
  const [charPos, setCharPos] = useState(0);

  const fullText = lines?.[idx] ?? "";
  const isTyping = Boolean(lines && charPos < fullText.length);

  useEffect(() => {
    setIdx(0);
    setCharPos(0);
  }, [lines]);

  useEffect(() => {
    if (!lines || charPos >= fullText.length) return;
    const timer = window.setInterval(() => {
      setCharPos((prev) => {
        const next = prev + 1;
        if (next % 4 === 0) sfx.typeTick();
        return next;
      });
    }, 18);
    return () => window.clearInterval(timer);
  }, [lines, idx, fullText, charPos]);

  const handleAdvance = () => {
    if (!lines) return;
    if (isTyping) {
      setCharPos(fullText.length);
      return;
    }
    sfx.click();
    if (idx < lines.length - 1) {
      setIdx((prev) => prev + 1);
      setCharPos(0);
    } else {
      onComplete();
    }
  };

  useEffect(() => {
    if (!lines) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleAdvance();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!lines) return null;

  return (
    <div className="dialogue-backdrop">
      <div
        className="dialogue-box"
        role="dialog"
        aria-live="polite"
        onClick={handleAdvance}
      >
        <div className="dialogue-speaker-avatar">
          <img src="/assets/mascot-rubo.png" alt="Rubo A.I." />
        </div>
        <div className="dialogue-content">
          <div className="dialogue-top-row">
            <span className="dialogue-speaker-name">Rubo A.I.</span>
            <span className="dialogue-step-count mono">
              {idx + 1} / {lines.length}
            </span>
          </div>
          <p className="dialogue-text">{fullText.slice(0, charPos)}</p>
        </div>
        <button
          className="btn-game btn-primary btn-dialogue-next"
          type="button"
        >
          {idx === lines.length - 1 ? "Mulai" : "Lanjut"}
        </button>
      </div>
    </div>
  );
}

interface DidYouKnowOverlayProps {
  text: string | null;
  onComplete: () => void;
}

export function DidYouKnowOverlay({
  text,
  onComplete,
}: DidYouKnowOverlayProps) {
  const [charPos, setCharPos] = useState(0);
  const fullText = text ?? "";
  const isTyping = Boolean(text && charPos < fullText.length);

  useEffect(() => {
    setCharPos(0);
  }, [text]);

  useEffect(() => {
    if (!text || charPos >= fullText.length) return;
    const timer = window.setInterval(() => {
      setCharPos((prev) => prev + 1);
    }, 16);
    return () => window.clearInterval(timer);
  }, [text, fullText, charPos]);

  const handleClose = () => {
    if (!text) return;
    if (isTyping) {
      setCharPos(fullText.length);
      return;
    }
    sfx.click();
    onComplete();
  };

  useEffect(() => {
    if (!text) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!text) return null;

  return (
    <div className="didyouknow-backdrop">
      <div
        className="didyouknow-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dykHeading"
      >
        <img
          src="/assets/mascot-rubo.png"
          alt=""
          className="dyk-peeking-mascot"
        />
        <h2 className="dyk-title" id="dykHeading">
          Tahukah Kamu?
        </h2>
        <div className="dyk-inner-box">
          <p className="dyk-body-text">{fullText.slice(0, charPos)}</p>
        </div>
        <button
          className="btn-game btn-dyk-continue"
          type="button"
          onClick={handleClose}
        >
          Lanjut
        </button>
      </div>
    </div>
  );
}
