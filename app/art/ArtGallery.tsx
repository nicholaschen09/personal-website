'use client';

import Image from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import LazyLoopVideo from '@/components/LazyLoopVideo';
import artworks from './artworks.json';

function artworkDetails(artwork: (typeof artworks)[number]) {
  return [artwork.medium, artwork.size]
    .filter((value) => value !== 'Not listed')
    .join(' · ');
}

function ArtworkCaption({
  id,
  title,
  details,
  year,
}: {
  id?: string;
  title: string;
  details?: string;
  year?: string | null;
}) {
  return (
    <div className="!mt-2 flex items-baseline gap-1 text-xs text-stone-500">
      <h2 id={id} className="shrink-0 text-xs text-stone-400">
        {title}
      </h2>
      {details && (
        <>
          <span aria-hidden="true">–</span>
          <p className="min-w-0 truncate" title={details}>
            {details}
          </p>
        </>
      )}
      {year && <span className="ml-auto shrink-0 tabular-nums">{year}</span>}
    </div>
  );
}

export default function ArtGallery() {
  const [selected, setSelected] = useState<(typeof artworks)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selectedDetails = selected ? artworkDetails(selected) : '';

  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <>
      <section aria-label="Artwork gallery" className="page-content-after-header space-y-10">
        {artworks.map((artwork, index) => (
          <Fragment key={artwork.src}>
            <button
              id={artwork.src.slice(5, -5)}
              type="button"
              onClick={() => setSelected(artwork)}
              aria-label={`View ${artwork.alt}`}
              className="block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-300"
            >
              <Image
                src={artwork.src}
                alt={artwork.alt}
                width={artwork.width}
                height={artwork.height}
                sizes="(min-width: 528px) 480px, calc(100vw - 48px)"
                quality={85}
                priority={index < 2}
                className="h-auto w-full transition-opacity hover:opacity-90"
              />
            </button>
            <ArtworkCaption
              title={artwork.title}
              details={artworkDetails(artwork)}
              year={artwork.year}
            />
            {artwork.src === '/art/art-32.webp' && (
              <div className="space-y-0.5">
                <LazyLoopVideo
                  src="/art/animation-process.mp4"
                  poster="/art/animation-process-poster.jpg"
                  label="Animation process"
                  width={768}
                  height={432}
                  className="w-full"
                />
                <ArtworkCaption
                  id="frustration-animation"
                  title="Frustration animation process"
                  details="Blender"
                  year="2023"
                />
              </div>
            )}
            {artwork.src === '/art/art-31.webp' && (
              <div className="space-y-0.5">
                <LazyLoopVideo
                  src="/art/alienated-animation.mp4"
                  poster="/art/alienated-animation.jpg"
                  label="Alienated 3D animation"
                  width={1280}
                  height={720}
                  className="w-full"
                />
                <ArtworkCaption
                  id="feeling-alienated-animation"
                  title="Feeling alienated animation"
                  details="Blender"
                  year="2023"
                />
              </div>
            )}
          </Fragment>
        ))}
      </section>

      <dialog
        ref={dialogRef}
        aria-label={selected ? undefined : 'Artwork viewer'}
        aria-labelledby={selected ? 'artwork-dialog-title' : undefined}
        onClose={() => setSelected(null)}
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none items-center justify-center overflow-hidden bg-transparent p-6 text-white backdrop:bg-black/90 open:flex md:p-12"
      >
        <button
          type="button"
          aria-label="Close artwork background"
          tabIndex={-1}
          onClick={() => dialogRef.current?.close()}
          className="absolute inset-0 cursor-zoom-out"
        />
        {selected && (
          <figure className="relative flex max-h-full max-w-full flex-col items-center gap-3">
            <button
              type="button"
              aria-label="Close enlarged artwork"
              onClick={() => dialogRef.current?.close()}
              className="flex min-h-0 max-w-full cursor-zoom-out items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-300"
            >
              <Image
                src={selected.src}
                alt={selected.alt}
                width={selected.width}
                height={selected.height}
                unoptimized
                className="h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full object-contain"
              />
            </button>
            <figcaption className="max-w-full text-center">
              <span id="artwork-dialog-title" className="block text-sm text-stone-100">
                {selected.title}
                {selected.year && <span className="text-stone-400"> · {selected.year}</span>}
              </span>
              {selectedDetails && (
                <span className="mt-1 block text-xs text-stone-400">{selectedDetails}</span>
              )}
            </figcaption>
          </figure>
        )}
        <button
          type="button"
          aria-label="Close artwork"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center text-3xl text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-300"
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
