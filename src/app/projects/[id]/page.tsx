import { ProjectDetail } from '../../../components/ProjectDetail';
import { STATIC_PROJECTS } from '../../../sections/Projects';
import { CursorSpotlight } from '../../../components/CursorSpotlight';

export function generateStaticParams() {
  return ['resulta', 'share-file', 'booko', 'no-sleep', 'bolco-erp-seva', 'quiz-maker'].map((id) => ({ id }));
}

export default async function ProjectDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <CursorSpotlight />
      <ProjectDetail projectId={id} staticProjects={STATIC_PROJECTS} />
    </>
  );
}
