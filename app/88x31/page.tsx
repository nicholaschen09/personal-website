import { projectMetadata } from '@/lib/project-metadata';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';

export const metadata = projectMetadata({
  title: '88×31 Buttons',
  description: 'A tiny collection of animated web buttons.',
  path: '/88x31',
});

export default function WebButtonsPage() {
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
          <span className="text-stone-400">88×31 Buttons</span>
        </header>

        <section className="page-content-after-header">
          <div className="mb-5">
            <h1 className="text-[22px] font-medium text-white md:text-[28px]">88×31 Buttons</h1>
            <p className="mt-1 text-sm text-stone-500">Nicholas Chen · December 2026</p>
          </div>

          <p className="text-xs font-normal leading-relaxed text-stone-300 md:text-sm">
            This tiny collection of animated web buttons draws on the 88×31 badges people used to
            express their hobbies, interests, and personality on personal websites. I&apos;ve been
            making them on the side as a small creative outlet, and working in this tiny format has
            brought back my passion for art from high school.
          </p>

          <div role="group" aria-label="Web badges" className="mt-5 flex flex-wrap gap-2">
            <Image
              src="/badges/openai-wrapper-orange.gif"
              width={176}
              height={62}
              alt="Not a wrapper. POST api.openai.com."
              unoptimized
              className="block h-auto w-[calc((100%-1rem)/3)] md:w-[152px]"
              style={{ imageRendering: 'pixelated' }}
            />
            <Image
              src="/badges/grok-blue-borderless.gif"
              width={176}
              height={62}
              alt="@grok is this true?"
              unoptimized
              className="block h-auto w-[calc((100%-1rem)/3)] md:w-[152px]"
              style={{ imageRendering: 'pixelated' }}
            />
            <Image
              src="/badges/beijing.svg"
              width={176}
              height={62}
              alt="北京 — Beijing"
              className="block h-auto w-[calc((100%-1rem)/3)] md:w-[152px]"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        </section>

        <Footer className="mt-8" />
      </div>
    </main>
  );
}
