import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';
import BlogViewCount from '@/components/BlogViewCount';
import ImageLightbox from '@/components/ImageLightbox';
import TableOfContents, { TOCSection } from '@/components/TableOfContents';
import PostContent from './content.mdx';

const sections: TOCSection[] = [
  { id: 'starting', title: 'Starting my engineering internship' },
  { id: 'agent-context', title: 'Agent context and skills' },
  { id: 'playground', title: 'The Playground' },
  { id: 'work-hard-play-hard', title: 'Work hard, play hard' },
  { id: 'takeaways', title: 'Key takeaways' },
  { id: 'wrapping-up', title: 'Wrapping up' },
];

export default function MeliusSummerInternshipBlog() {
  return (
    <main className="min-h-screen bg-[#1a1a1a] px-6 pb-12 pt-10 text-stone-300 md:px-12 md:pt-12">
      <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-[minmax(13rem,1fr)_minmax(0,30rem)_minmax(0,1fr)] lg:gap-8 lg:items-start">
        <TableOfContents sections={sections} title="" className="lg:mt-20" />
        <ImageLightbox>
          <article className="w-full max-w-[30rem] mx-auto">
            <header className="sticky top-0 z-40 -mt-4 -mx-6 flex items-center gap-1 bg-[#1a1a1a] px-6 pt-4 pb-4 text-xs font-normal leading-none backdrop-blur md:-mx-12 md:px-12 md:text-sm lg:-mx-0 lg:px-0">
              <Link
                href="/"
                className="text-xs font-normal leading-none text-stone-50 transition-colors hover:text-stone-300 md:text-sm"
              >
                Nicholas Chen
              </Link>
              <span className="text-stone-500"> / </span>
              <Link
                href="/writing"
                className="text-stone-400 transition-colors hover:text-stone-200"
              >
                Writing
              </Link>
              <span className="text-stone-500"> / </span>
              <span className="text-stone-400">Melius Summer Internship</span>
            </header>

            <h1 className="mt-2 text-[22px] md:text-[28px] font-medium text-white mb-2">
              My Summer Internship with Melius
            </h1>
            <p className="flex items-baseline justify-between gap-4 text-stone-500 text-sm mb-6">
              <span>Nicholas Chen · August 2026</span>
              <BlogViewCount path="/writing/melius-summer-internship" increment />
            </p>

            <figure className="mb-6">
              <Image
                src="/writing/melius-summer-internship/cover.png"
                alt="A Melius canvas project with connected creative agent generations"
                width={3112}
                height={2088}
                sizes="(max-width: 768px) calc(100vw - 48px), 480px"
                priority
                className="w-full object-cover"
              />
            </figure>

            <div
              className="writing-post-content space-y-8 text-xs md:text-sm leading-relaxed"
              style={{ fontWeight: 400 }}
            >
              <PostContent />
            </div>
            <Footer className="mt-10" />
          </article>
        </ImageLightbox>
        <div className="hidden lg:block" />
      </div>
    </main>
  );
}
