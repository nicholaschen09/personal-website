import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import BlogViewCount from '@/components/BlogViewCount';
import TableOfContents, { TOCSection } from '@/components/TableOfContents';
import PostContent from './content.mdx';

const sections: TOCSection[] = [
  { id: 'thoughtful-work', title: 'Be thoughtful and prioritize high-value work' },
  { id: 'data-decisions', title: 'Make data-driven product decisions' },
  { id: 'do-not-change', title: "If no one complains, don't change it" },
  { id: 'customers', title: 'Your customers are always number one' },
  { id: 'marketing', title: 'Marketing is an engineering skill too' },
  { id: 'reference-products', title: 'Study and reference your favorite products' },
  { id: 'chaos', title: "Don't let the chaos get to you" },
  { id: 'communication', title: 'Thoughtful communication is key' },
  { id: 'primitives', title: 'Start with primitives first' },
  { id: 'culture', title: 'Being a culture fit is important' },
];

export default function StartupLessonsBlog() {
  return (
    <main className="min-h-screen bg-[#1a1a1a] px-6 pb-12 pt-10 text-stone-300 md:px-12 md:pt-12">
      <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-[minmax(13rem,1fr)_minmax(0,30rem)_minmax(0,1fr)] lg:gap-8 lg:items-start">
        <TableOfContents sections={sections} title="" className="lg:mt-20" />
        <article className="w-full max-w-[30rem] mx-auto">
          <header className="sticky top-0 z-40 -mt-4 -mx-6 flex items-center gap-1 bg-[#1a1a1a] px-6 pt-4 pb-4 text-xs font-normal leading-none backdrop-blur md:-mx-12 md:px-12 md:text-sm lg:-mx-0 lg:px-0">
            <Link
              href="/"
              className="text-xs font-normal leading-none text-stone-50 transition-colors hover:text-stone-300 md:text-sm"
            >
              Nicholas Chen
            </Link>
            <span className="text-stone-500"> / </span>
            <Link href="/writing" className="text-stone-400 transition-colors hover:text-stone-200">
              Writing
            </Link>
            <span className="text-stone-500"> / </span>
            <span className="text-stone-400">Startup Lessons</span>
          </header>

          <h1 className="mt-2 text-[22px] md:text-[28px] font-medium text-white mb-2">
            10 Lessons from Working at Startups
          </h1>
          <p className="flex items-baseline justify-between gap-4 text-stone-500 text-sm mb-6">
            <span>Nicholas Chen · June 2026</span>
            <BlogViewCount path="/writing/startup-lessons" increment />
          </p>

          <figure className="mb-6">
            <Image
              src="/writing/startup-lessons/cover.png"
              alt="Hand-drawn circles labeled PM, engineering, docs, UX, and marketing"
              width={1200}
              height={480}
              sizes="(max-width: 768px) calc(100vw - 48px), 480px"
              priority
              className="w-full object-cover"
            />
          </figure>

          <div className="writing-post-content space-y-8 text-xs md:text-sm leading-relaxed" style={{ fontWeight: 400 }}>
              <PostContent />
            </div>

          <Footer className="mt-10" />
        </article>
        <div className="hidden lg:block" />
      </div>
    </main>
  );
}
