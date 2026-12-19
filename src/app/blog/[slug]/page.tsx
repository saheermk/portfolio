import { BlogDetail } from '../../../components/BlogDetail';
import { CursorSpotlight } from '../../../components/CursorSpotlight';
import { ALL_PROFESSION_ARTICLES } from '../../../data/professionArticles';

export function generateStaticParams() {
  return [
    { slug: 'why-professionals-need-a-website' },
    ...ALL_PROFESSION_ARTICLES.map((a) => ({ slug: a.slug })),
  ];
}

export default async function BlogDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <>
      <CursorSpotlight />
      <BlogDetail slug={slug} />
    </>
  );
}
