import { projectMetadata } from '@/lib/project-metadata';
import Footer from '@/components/Footer';
import ImageLightbox from '@/components/ImageLightbox';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = projectMetadata({
  title: 'Feedback Pipeline',
  description: 'A Python ETL pipeline for collecting, processing, and analyzing customer feedback.',
  path: '/customer-feedback-etl-pipeline',
  image: '/customer-feedback-etl-pipeline/pipeline.png',
});

export default function CustomerFeedbackEtlPipelinePage() {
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
          <span className="text-stone-400">Feedback Pipeline</span>
        </header>

        <section className="page-content-after-header">
          <div className="mb-5">
            <h1 className="text-[22px] font-medium text-white md:text-[28px]">Feedback Pipeline</h1>
            <p className="mt-1 text-sm text-stone-500">
              <span className="block">Nicholas Chen · April 2025</span>
              <span className="project-meta-links">
                <a
                  href="https://github.com/nicholaschen09/customer-feedback-etl-pipeline"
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
            A Python ETL pipeline for aggregating customer feedback, cleaning and transforming the
            data, and generating insights to help improve customer satisfaction.
          </p>

          <ImageLightbox>
            <div className="mt-5 overflow-hidden rounded-md border border-stone-800">
              <Image
                src="/customer-feedback-etl-pipeline/pipeline.png"
                alt="Feedback Pipeline table showing timestamps, users, and collected tweets"
                width={836}
                height={562}
                className="h-auto w-full"
                priority
              />
            </div>
          </ImageLightbox>
        </section>

        <Footer className="mt-8" />
      </div>
    </main>
  );
}
