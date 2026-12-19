import type { Metadata } from 'next';
import { AboutPage } from '../../components/AboutPage';
import { CursorSpotlight } from '../../components/CursorSpotlight';

export const metadata: Metadata = {
  title: 'About Saheer MK | Best & Affordable Freelance Full Stack Developer in Kerala, Dubai & India',
  description:
    'Learn about Saheer MK—a final-year BCA student at Sreenarayanaguru Open University, Steyp full stack developer, and freelance software engineer.',
};

export default function AboutRoute() {
  return (
    <>
      <CursorSpotlight />
      <AboutPage />
    </>
  );
}
