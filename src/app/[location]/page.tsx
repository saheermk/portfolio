import type { Metadata } from 'next';
import { ALL_LOCATIONS, LOCATION_PAGES } from '../../data/locations';
import { LocationSEOPage } from '../../components/LocationSEOPage';
import { CursorSpotlight } from '../../components/CursorSpotlight';

export function generateStaticParams() {
  return ALL_LOCATIONS.map((loc) => ({ location: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location } = await params;
  const data = LOCATION_PAGES[location] || LOCATION_PAGES.dubai;
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: {
      canonical: `https://saheermk.pages.dev/${data.slug}`,
    },
  };
}

export default async function LocationRoute({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;
  return (
    <>
      <CursorSpotlight />
      <LocationSEOPage slug={location} />
    </>
  );
}
