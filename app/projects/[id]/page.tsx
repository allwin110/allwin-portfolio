import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getNextProject, getProject, projectsData } from '../../data/projects';
import { CaseStudyView } from './case-study-view';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return {};
  return {
    title: `${project.title} case study`,
    description: project.description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      type: 'article',
      title: `${project.title} · Allwin Alex`,
      description: project.description,
      url: `/projects/${project.id}`,
      images: [{ url: project.image, alt: project.imageNames?.[0] ?? project.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} · Allwin Alex`,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();
  return <CaseStudyView project={project} nextProject={getNextProject(id)} />;
}
