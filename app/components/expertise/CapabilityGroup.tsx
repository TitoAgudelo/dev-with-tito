import Link from "next/link";

import type { Capability, CapabilityMiniCase } from "../../../content/expertise";
import type { Project } from "../../../content/projects";
import TagList from "../content/TagList";

function MiniCase({ miniCase }: { readonly miniCase: CapabilityMiniCase }) {
  return (
    <>
      <h4>{miniCase.title}</h4>
      <dl>
        {miniCase.points.map((point) => (
          <div key={point.label}>
            <dt>{point.label}</dt>
            <dd>{point.detail}</dd>
          </div>
        ))}
      </dl>
      <ul>
        {miniCase.links.map((link) => (
          <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
        ))}
      </ul>
    </>
  );
}

export default function CapabilityGroup({
  capability,
  projects,
}: {
  readonly capability: Capability;
  readonly projects: readonly Project[];
}) {
  return (
    <article id={capability.id} className="capability-group">
      <div className="capability-group__content">
        <h2>{capability.name}</h2>
        <p className="capability-group__problem"><strong>Problem class:</strong> {capability.problemStatement}</p>
        <p><strong>Approach:</strong> {capability.approach}</p>
        <TagList label={`${capability.name} technologies and practices`} items={capability.technologies} />
      </div>
      {projects.length > 0 || capability.miniCase ? (
        <div className="capability-group__evidence">
          <h3>Supporting evidence</h3>
          {projects.length > 0 ? (
            <ul>
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/work/${project.slug}`}>{project.organization}: {project.title}</Link>
                </li>
              ))}
            </ul>
          ) : null}
          {capability.miniCase ? <MiniCase miniCase={capability.miniCase} /> : null}
        </div>
      ) : null}
    </article>
  );
}
