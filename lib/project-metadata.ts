import type { Metadata } from 'next';

const siteUrl = 'https://nicholaschen.me';

type ProjectMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  video?: string;
};

export function projectMetadata({
  title,
  description,
  path,
  image,
  video,
}: ProjectMetadataOptions): Metadata {
  const imageUrl = image && new URL(image, siteUrl).toString();
  const videoUrl = video && new URL(video, siteUrl).toString();

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: new URL(path, siteUrl).toString(),
      ...(imageUrl && { images: [{ url: imageUrl, alt: `${title} preview` }] }),
      ...(videoUrl && { videos: [{ url: videoUrl, type: 'video/mp4' }] }),
    },
    twitter: {
      card: imageUrl ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(imageUrl && { images: [imageUrl] }),
    },
  };
}
