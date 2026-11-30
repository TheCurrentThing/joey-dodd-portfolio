import { useEffect, useRef } from "react";
import { isVideoUrl } from "../../lib/media";

export type LightboxItem = { src: string; alt: string; caption?: string };

/** Full-size viewer with previous/next, arrow keys and Escape. */
export default function Lightbox({
  items,
  index,
  onChange,
  onClose,
}: {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const open = index !== null && items[index] !== undefined;
  const count = items.length;

  useEffect(() => {
    if (!open) return;
    const returnFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      returnFocus?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open || index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight" && count > 1) onChange((index + 1) % count);
      else if (event.key === "ArrowLeft" && count > 1) onChange((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, count, onChange, onClose]);

  if (!open || index === null) return null;
  const item = items[index];

  return (
    <div
      className="redesign rd-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${count}`}
      onClick={onClose}
    >
      <div className="rd-lightbox-bar" onClick={(event) => event.stopPropagation()}>
        <span className="rd-eyebrow">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <button ref={closeButton} type="button" className="rd-lightbox-close" onClick={onClose}>
          Close
        </button>
      </div>
      <figure className="rd-lightbox-figure" onClick={(event) => event.stopPropagation()}>
        {isVideoUrl(item.src) ? (
          <video src={item.src} controls autoPlay playsInline />
        ) : (
          <img src={item.src} alt={item.alt} />
        )}
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>
      {count > 1 && (
        <>
          <button
            type="button"
            className="rd-lightbox-step rd-lightbox-prev"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              onChange((index - 1 + count) % count);
            }}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="rd-lightbox-step rd-lightbox-next"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              onChange((index + 1) % count);
            }}
          >
            <span aria-hidden="true">→</span>
          </button>
        </>
      )}
    </div>
  );
}
