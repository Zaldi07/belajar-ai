import { useEffect, useState } from "react";
import { parseYoutubeId, type YoutubeMap } from "../utils/youtube";

interface YoutubeModalProps {
  open: boolean;
  initialMap: YoutubeMap;
  onClose: () => void;
  onSave: (map: YoutubeMap) => void;
  onReset: () => void;
}

export function YoutubeModal({
  open,
  initialMap,
  onClose,
  onSave,
  onReset,
}: YoutubeModalProps) {
  const [url1, setUrl1] = useState(initialMap[1]);
  const [url5, setUrl5] = useState(initialMap[5]);
  const [url7, setUrl7] = useState(initialMap[7]);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (open) {
      setUrl1(initialMap[1]);
      setUrl5(initialMap[5]);
      setUrl7(initialMap[7]);
      setHasError(false);
    }
  }, [open, initialMap]);

  if (!open) return null;

  const handleSave = () => {
    const v1 = url1.trim();
    const v5 = url5.trim();
    const v7 = url7.trim();

    if (
      (v1 && !parseYoutubeId(v1)) ||
      (v5 && !parseYoutubeId(v5)) ||
      (v7 && !parseYoutubeId(v7))
    ) {
      setHasError(true);
      return;
    }

    setHasError(false);
    onSave({ 1: v1, 5: v5, 7: v7 });
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ytModalTitle"
      >
        <div className="modal-top">
          <h2 className="modal-heading" id="ytModalTitle">
            Pasang Video YouTube
          </h2>
          <button
            className="modal-close-x"
            type="button"
            aria-label="Tutup"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <p className="modal-help">
          Tempel link YouTube untuk tahap video (Level 1, 5, atau 7). Jika
          dikosongkan, halaman akan menampilkan sampul ilustrasi beserta tab{" "}
          <strong>Baca Materi Singkat</strong>.
        </p>

        <div className="yt-fields-stack">
          <div className="field-group">
            <label htmlFor="inputYt1">
              Video Tahap 1 — Apa itu Machine Learning?
            </label>
            <input
              type="url"
              id="inputYt1"
              className="text-input mono"
              placeholder="https://www.youtube.com/watch?v=..."
              value={url1}
              onChange={(e) => setUrl1(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="inputYt5">
              Video Tahap 5 — Data Latih &amp; Bias AI (Opsional)
            </label>
            <input
              type="url"
              id="inputYt5"
              className="text-input mono"
              placeholder="https://www.youtube.com/watch?v=..."
              value={url5}
              onChange={(e) => setUrl5(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="inputYt7">
              Video Tahap 7 — Dampak AI bagi Lingkungan (Opsional)
            </label>
            <input
              type="url"
              id="inputYt7"
              className="text-input mono"
              placeholder="https://www.youtube.com/watch?v=..."
              value={url7}
              onChange={(e) => setUrl7(e.target.value)}
            />
          </div>
        </div>
        {hasError && (
          <p className="field-error">
            Link YouTube tidak valid. Gunakan format youtube.com/watch?v=...
            atau youtu.be/...
          </p>
        )}

        <div className="modal-footer">
          <button
            className="btn-game btn-secondary"
            type="button"
            onClick={onReset}
          >
            Kosongkan
          </button>
          <button
            className="btn-game btn-primary"
            type="button"
            onClick={handleSave}
          >
            Simpan Video
          </button>
        </div>
      </div>
    </div>
  );
}
