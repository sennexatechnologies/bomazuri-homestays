import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent } from "react";
import { Icon } from "./Icon";
import { asset, type Category, type Photo, type Stay } from "./site-content";

export const categories: Category[] = [
  "Exterior",
  "Bedrooms",
  "Living areas",
  "Kitchen",
  "Bathrooms",
  "Outdoor spaces",
];
export type GalleryPhoto = Photo & { stayName: string };

export function Picture({ photo, priority = false }: { photo: Photo; priority?: boolean }) {
  return (
    <img
      src={asset(photo.src)}
      srcSet={photo.small ? `${asset(photo.small)} 768w, ${asset(photo.src)} 1536w` : undefined}
      sizes={photo.small ? "100vw" : undefined}
      alt={photo.alt}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}

export function PhotoLabel({ photo }: { photo: Photo }) {
  return photo.concept && <span className="photo-label">Illustrative image</span>;
}

export function Modal({
  title,
  onClose,
  children,
  style = "",
  onKeyDown,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  style?: string;
  onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={`modal ${style}`}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          onClose();
        } else {
          onKeyDown?.(event);
        }
      }}
    >
      <div className="modal-inner">
        <button
          className="modal-close icon-button"
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          autoFocus
        >
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export function Lightbox({
  photos,
  initialIndex,
  onClose,
}: {
  photos: GalleryPhoto[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const photo = photos[index];
  const move = (step: number) =>
    setIndex((current) => (current + step + photos.length) % photos.length);

  return (
    <Modal
      title="Photo gallery"
      style="lightbox"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="lightbox-image">
        <Picture photo={photo} />
        <PhotoLabel photo={photo} />
      </div>
      <div className="lightbox-controls">
        <button
          className="icon-button"
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous image"
          disabled={photos.length < 2}
        >
          <Icon name="left" />
        </button>
        <div aria-live="polite">
          <strong>
            {photo.category} · {photo.stayName}
          </strong>
          <p>
            {index + 1} / {photos.length}
            {photo.concept ? " · Concept only, not a property photograph" : ""}
          </p>
        </div>
        <button
          className="icon-button"
          type="button"
          onClick={() => move(1)}
          aria-label="Next image"
          disabled={photos.length < 2}
        >
          <Icon name="arrow" />
        </button>
      </div>
    </Modal>
  );
}

export function Gallery({
  stays,
  open,
}: {
  stays: Stay[];
  open: (photos: GalleryPhoto[], index: number) => void;
}) {
  const [filter, setFilter] = useState<Category | "All photos">("All photos");
  const photos: GalleryPhoto[] = stays.flatMap((stay) =>
    stay.photos.map((photo) => ({ ...photo, stayName: stay.shortName })),
  );
  const visible =
    filter === "All photos" ? photos : photos.filter((photo) => photo.category === filter);
  const available = categories.filter((category) =>
    photos.some((photo) => photo.category === category),
  );

  return (
    <section className="section gallery-section" id="gallery" aria-labelledby="gallery-title">
      <div className="shell">
        <div className="section-heading gallery-heading">
          <div>
            <p className="eyebrow">
              <span /> The gallery
            </p>
            <h2 id="gallery-title">
              A closer <em>look.</em>
            </h2>
          </div>
          <p>
            {photos.some(({ concept }) => concept)
              ? "Illustrative placeholders for this private concept. These images are not photographs of BomaZuri’s properties."
              : "Take a closer look at the spaces that make up each of our stays in Tala."}
          </p>
        </div>
        <div className="gallery-filters" role="group" aria-label="Filter gallery by space">
          {(["All photos", ...available] as const).map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {visible.map((photo, index) => (
            <button
              className="gallery-tile media"
              key={`${photo.stayName}-${photo.src}`}
              type="button"
              onClick={() => open(visible, index)}
              aria-label={`Expand ${photo.category.toLowerCase()} image for ${photo.stayName}`}
            >
              <Picture photo={photo} />
              <PhotoLabel photo={photo} />
              <span className="gallery-caption">
                <span>
                  {photo.category}
                  <small>{photo.stayName}</small>
                </span>
                <span className="gallery-expand">
                  <Icon name="expand" size={17} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
