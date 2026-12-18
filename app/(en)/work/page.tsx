import type { Metadata } from "next";

import { additionalWork, publishedProjects } from "../../../content/projects";
import { WORK_PAGE } from "../../../content/work-page";
import { createPageMetadata } from "../../../lib/metadata";
import ContactCTA from "../../components/content/ContactCTA";
import PageHero from "../../components/content/PageHero";
import Container from "../../components/foundation/Container";
import WorkExplorer from "../../components/work/WorkExplorer";
import "../../work.css";

export const metadata: Metadata = createPageMetadata({
  title: WORK_PAGE.meta.title,
  description: WORK_PAGE.meta.description,
  path: "/work",
});

export default function WorkPage() {
  const featured = publishedProjects.map((project) => ({
    slug: project.slug,
    organization: project.organization,
    title: project.title,
    impact: project.summary,
    kinds: project.kinds,
    tags: project.technologies.slice(0, 5),
    own: project.ownership === "own",
    diagram: project.diagram,
    cover: project.cover ? { small: project.cover.small, alt: project.cover.alt } : undefined,
  }));
  const compact = additionalWork.map((item) => ({
    id: item.id,
    organization: item.organization,
    title: item.title,
    summary: item.summary,
    kinds: item.kinds,
    tags: item.technologies,
    period: item.period,
  }));

  return (
    <>
      <PageHero eyebrow={WORK_PAGE.eyebrow} title={WORK_PAGE.title} description={WORK_PAGE.description} />
      <Container>
        <WorkExplorer
          featured={featured}
          compact={compact}
          filters={WORK_PAGE.filters}
          copy={WORK_PAGE}
        />
      </Container>
      <ContactCTA title={WORK_PAGE.cta} />
    </>
  );
}
