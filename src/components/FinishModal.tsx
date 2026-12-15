import { IconArrowRight } from "./Icons";

interface FinishModalProps {
  open: boolean;
  totalTrained: number;
  accuracy: number;
  avgConfidence: number;
  onClose: () => void;
  onReplay: () => void;
  onGoToChapters: () => void;
}

export function FinishModal({
  open,
  totalTrained,
  accuracy,
  avgConfidence,
  onClose,
  onReplay,
  onGoToChapters,
}: FinishModalProps) {
  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog finish-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="finishModalTitle"
      >
        <div className="finish-hero">
          <img
            src="/assets/bg-stage.png"
            alt=""
            className="finish-hero-bg"
          />
          <div className="finish-hero-cast">
            <img
              src="/assets/bin-organik.png"
              alt=""
              className="finish-bin"
            />
            <img
              src="/assets/mascot-rubo.png"
              alt="Rubo A.I."
              className="finish-mascot"
            />
            <img
              src="/assets/bin-anorganik.png"
              alt=""
              className="finish-bin"
            />
          </div>
        </div>
        <h2 className="modal-heading" id="finishModalTitle">
          Selamat, Kamu Menyelesaikan Chapter 1!
        </h2>
        <p className="modal-help">
          Kamu telah mempelajari bagaimana Machine Learning bekerja: mulai dari
          memberi data latih, menguji prediksi, mengatasi bias data, hingga
          melihat skor keyakinan AI.
        </p>
        <div className="finish-stats-row mono">
          <div className="finish-stat">
            <span className="finish-stat-val">{totalTrained}</span>
            <span className="finish-stat-lbl">Data Dilatih</span>
          </div>
          <div className="finish-stat">
            <span className="finish-stat-val">
              {totalTrained === 0 ? "50%" : `${accuracy}%`}
            </span>
            <span className="finish-stat-lbl">Ketepatan AI</span>
          </div>
          <div className="finish-stat">
            <span className="finish-stat-val">{avgConfidence}%</span>
            <span className="finish-stat-lbl">Keyakinan AI</span>
          </div>
        </div>
        <div className="modal-footer">
          <button
            className="btn-game btn-secondary"
            type="button"
            onClick={onReplay}
          >
            Ulangi Chapter 1
          </button>
          <button
            className="btn-game btn-primary finish-chapters-btn"
            type="button"
            onClick={onGoToChapters}
          >
            <span>Ke Daftar Chapter</span>
            <IconArrowRight size={16} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </div>
  );
}
