import { projectMetadata } from '@/lib/project-metadata';
import Footer from '@/components/Footer';
import LazyLoopVideo from '@/components/LazyLoopVideo';
import Link from 'next/link';

export const metadata = projectMetadata({
  title: 'Focus Reminder',
  description:
    'A Chrome extension that tracks time on distracting websites and helps users refocus.',
  path: '/chrome-productivity-reminder',
  image: '/chrome-productivity-reminder/demo.jpg',
  video: '/chrome-productivity-reminder/demo.mp4',
});

export default function ChromeProductivityReminderPage() {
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
          <span className="text-stone-400">Focus Reminder</span>
        </header>

        <section className="page-content-after-header">
          <div className="mb-5">
            <h1 className="text-[22px] font-medium text-white md:text-[28px]">Focus Reminder</h1>
            <p className="mt-1 text-sm text-stone-500">
              <span className="block">Nicholas Chen · May 2025</span>
              <span className="project-meta-links">
                <a
                  href="https://github.com/nicholaschen09/chrome-productivity-reminder-pop-up"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-stone-100"
                >
                  GitHub
                </a>
              </span>
            </p>
          </div>

          <p className="text-xs font-normal leading-relaxed text-stone-300 md:text-sm">
            A Chrome extension that reminds you to refocus when you visit distracting sites like
            YouTube, TikTok, or Instagram. It tracks time spent on those sites and lets you continue
            or head back to a productivity site.
          </p>

          <LazyLoopVideo
            src="/chrome-productivity-reminder/demo.mp4"
            poster="/chrome-productivity-reminder/demo.jpg"
            label="Focus Reminder extension demo"
            width={960}
            height={572}
            className="mt-5 h-auto w-full rounded-md border border-stone-800 bg-black"
          />
        </section>

        <Footer className="mt-8" />
      </div>
    </main>
  );
}
