import type { ReactNode } from 'react';
import Image from 'next/image';

export function BlogFigure({
  src,
  alt,
  width,
  height,
  caption,
  className = 'mt-6',
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: ReactNode;
  className?: string;
}) {
  return (
    <figure className={className}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 768px) calc(100vw - 48px), 480px"
        className="w-full object-cover"
      />
      <figcaption className="text-stone-400 text-xs mt-2 italic">{caption}</figcaption>
    </figure>
  );
}

export function TeamLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="transition-colors hover:text-pink-300 focus-visible:text-pink-300"
    >
      {children}
    </a>
  );
}
