import { ABOUT_COPY } from "../../../content/about";

export default function CareerGlance() {
  const { glance } = ABOUT_COPY;
  return (
    <section className="career-glance" aria-label={glance.label}>
      <ul>
        {glance.items.map((item) => (
          <li key={item.value}><strong>{item.value}</strong><span>{item.label}</span></li>
        ))}
      </ul>
    </section>
  );
}
