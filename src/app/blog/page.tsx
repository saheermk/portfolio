import type { Metadata } from 'next';
import { BlogList } from '../../components/BlogList';
import { CursorSpotlight } from '../../components/CursorSpotlight';

export const metadata: Metadata = {
  title: 'Blog & Articles | Saheer MK — Full Stack Developer',
  description:
    'Articles and guides on full stack engineering, React, Next.js, Django, SEO, and why every professional needs a website.',
};

export default function BlogRoute() {
  return (
    <>
      <CursorSpotlight />
      <BlogList />
    </>
  );
}
