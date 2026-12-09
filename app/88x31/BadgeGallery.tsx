'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const badges = [
  {
    name: 'Not a Wrapper',
    src: '/badges/openai-wrapper-orange.gif',
    alt: 'Not a wrapper. POST api.openai.com.',
    filename: 'not-a-wrapper.gif',
    date: '2026-12-03',
  },
  {
    name: '@grok Is This True?',
    src: '/badges/grok-blue-borderless.gif',
    alt: '@grok is this true?',
    filename: 'is-this-true.gif',
    date: '2026-12-03',
  },
  {
    name: 'Beijing',
    src: '/badges/beijing.gif',
    alt: '北京 — Beijing',
    filename: 'beijing.gif',
    date: '2026-12-04',
  },
  {
    name: 'Fireworks AI',
    src: '/badges/fireworks-ai.gif',
    alt: 'Fireworks AI in a scrolling lava-colored pixel marquee',
    filename: 'fireworks-ai.gif',
    date: '2026-12-04',
  },
  {
    name: 'Merry Christmas',
    src: '/badges/quiet-christmas-night.gif',
    alt: 'Animated Merry Christmas scene with a decorated tree, snowy ground, and a lit cabin',
    filename: 'quiet-christmas-night.gif',
    date: '2026-12-04',
  },
  {
    name: 'Hello World',
    src: '/badges/hello-world.gif',
    alt: 'Animated Hello World text on a black pixel-art badge',
    filename: 'hello-world.gif',
    date: '2026-12-04',
  },
  {
    name: 'Cat',
    src: '/badges/cat.gif',
    alt: 'Animated cat faces framed by bright pink circles',
    filename: 'cat.gif',
    date: '2026-12-06',
  },
  {
    name: 'Pi',
    src: '/badges/pi.gif',
    alt: 'Digits of pi appearing on a purple background',
    filename: 'pi.gif',
    date: '2026-12-08',
  },
] as const;

export default function BadgeGallery() {
  const [selected, setSelected] = useState<(typeof badges)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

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
      <div role="group" aria-label="Web badges" className="mt-5 flex flex-wrap gap-2">
        {badges.map((badge) => (
          <button
            key={badge.src}
            type="button"
            aria-label={`View ${badge.name} badge`}
            title={badge.name}
            onClick={() => setSelected(badge)}
            className="block w-[calc((100%-1rem)/3)] flex-none cursor-zoom-in ring-2 ring-transparent hover:ring-white focus-visible:ring-white md:w-[152px]"
          >
            <Image
              src={badge.src}
              width={176}
              height={62}
              alt={badge.alt}
              unoptimized
              className="block h-auto w-full"
              style={{ imageRendering: 'pixelated' }}
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={selected ? undefined : 'Badge viewer'}
        aria-labelledby={selected ? 'badge-dialog-title' : undefined}
        onClose={() => setSelected(null)}
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none items-center justify-center overflow-y-auto bg-transparent p-6 text-white backdrop:bg-black/90 open:flex md:p-12"
      >
        <button
          type="button"
          aria-label="Close badge background"
          tabIndex={-1}
          onClick={() => dialogRef.current?.close()}
          className="absolute inset-0 cursor-zoom-out"
        />
        {selected && (
          <div className="relative flex w-full max-w-[30rem] flex-col items-center gap-5">
            <Image
              src={selected.src}
              alt={selected.alt}
              width={176}
              height={62}
              unoptimized
              className="h-auto w-[min(80vw,352px)] max-w-full"
              style={{ imageRendering: 'pixelated' }}
            />
            <div className="flex w-[min(80vw,352px)] max-w-full items-baseline justify-between gap-4">
              <h2
                id="badge-dialog-title"
                className="whitespace-nowrap text-sm font-medium text-stone-100 md:text-base"
              >
                {selected.name}
              </h2>
              <time
                dateTime={selected.date}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-stone-400 md:text-base"
              >
                {selected.date.replaceAll('-', '/')}
              </time>
            </div>
          </div>
        )}
        {selected && (
          <a
            href={selected.src}
            download={selected.filename}
            aria-label={`Save ${selected.name} GIF`}
            title="Save GIF"
            className="absolute right-16 top-4 flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v3h16v-3" />
            </svg>
          </a>
        )}
        <button
          type="button"
          aria-label="Close badge"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center text-3xl text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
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
