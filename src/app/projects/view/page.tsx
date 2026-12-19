import { ProjectDetail } from '../../../components/ProjectDetail';
import { STATIC_PROJECTS } from '../../../sections/Projects';
import { CursorSpotlight } from '../../../components/CursorSpotlight';

export default function ProjectViewPage() {
  return (
    <>
      <CursorSpotlight />
      <ProjectDetail projectId="" staticProjects={STATIC_PROJECTS} />
    </>
  );
}
