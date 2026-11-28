# Writing posts

Each post keeps its route in `page.tsx`, its prose in `content.mdx`, and its link preview metadata in `layout.tsx`. The page component supplies the shared visual structure: breadcrumb, title, cover, table of contents, view count, and footer.

Write ordinary paragraphs in Markdown in `content.mdx`. Keep JSX for figures, embeds, styled headings, and other content that needs a React component or an exact class. Image captions use `text-stone-400`. When adding a new post, add it to `app/writing/page.tsx` and provide Open Graph and X card images in its layout metadata.
