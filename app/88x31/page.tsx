import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: '88×31',
  description: 'A tiny collection of animated web buttons.',
};

export default function WebButtonsPage() {
  return (
    <main className="min-h-screen bg-[#1a1a1a] px-6 py-10 text-stone-300 md:px-12 md:py-12">
      <div className="mx-auto w-full max-w-[30rem]">
        <header className="flex items-center gap-1 text-xs leading-none md:text-sm">
          <Link href="/" className="text-stone-50 transition-colors hover:text-stone-300">
            Nicholas Chen
          </Link>
          <span className="text-stone-500"> / </span>
          <h1 className="text-xs font-normal leading-none tracking-normal text-stone-400 md:text-sm">
            88×31
          </h1>
        </header>

        <div role="group" aria-label="Web badges" className="mt-4 flex flex-wrap gap-2">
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
            src="/badges/grok-blue.gif"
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

        <Footer className="mt-10" />
      </div>
    </main>
  );
}
