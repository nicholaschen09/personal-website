import Footer from '@/components/Footer';
import ImageLightbox from '@/components/ImageLightbox';
import { projectMetadata } from '@/lib/project-metadata';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = projectMetadata({
  title: 'Draw the Word',
  description:
    'A collaborative drawing game where everyone gets a word and adds their interpretation to a shared gallery.',
  path: '/draw-the-word',
  image: '/draw-the-word.png',
});

export default function DrawTheWordPage() {
  return (
    <main className="min-h-screen bg-[#1a1a1a] px-6 py-10 text-stone-300 md:px-12 md:py-12">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-[30rem] flex-col">
        <header className="flex items-center gap-1 text-xs font-normal leading-none md:text-sm">
          <Link
            href="/"
            className="text-xs font-normal leading-none text-stone-50 transition-colors hover:text-stone-300 md:text-sm"
          >
            Nicholas Chen
          </Link>
          <span className="text-stone-500"> / </span>
          <Link href="/projects" className="text-stone-400 transition-colors hover:text-stone-200">
            Projects
          </Link>
          <span className="text-stone-500"> / </span>
          <span className="text-stone-400">Draw the Word</span>
        </header>

        <section className="page-content-after-header">
          <div className="mb-5">
            <h1 className="text-[22px] font-medium text-white md:text-[28px]">Draw the Word</h1>
            <p className="mt-1 text-sm text-stone-500">
              <span className="block">Nicholas Chen · December 2026</span>
              <span className="project-meta-links">
                <a
                  href="https://nicholaschen09.github.io/draw-the-word/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-stone-100"
                >
                  Website
                </a>
                {' · '}
                <a
                  href="https://github.com/nicholaschen09/draw-the-word"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-stone-100"
                >
                  GitHub
                </a>
              </span>
            </p>
          </div>

          <p className="mb-5 text-xs font-normal leading-relaxed text-stone-300 md:text-sm">
            Everyone gets a random word and draws their interpretation. Each drawing joins a shared
            gallery, making it easy to compare how different people picture the same prompt.
          </p>

          <ImageLightbox>
            <div className="overflow-hidden rounded-md border border-stone-800">
              <Image
                src="/draw-the-word.png"
                alt="A gallery of hand-drawn interpretations from Draw the Word"
                width={1200}
                height={630}
                className="h-auto w-full"
              />
            </div>
          </ImageLightbox>
        </section>

        <Footer className="mt-8" />
      </div>
    </main>
  );
}
