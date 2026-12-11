/* eslint-disable @next/next/no-html-link-for-pages -- on work.tito.website "/" and "/solicitud" live in another root layout; full navigations are intended. */

import { ArrowRight, Building2, Check, FileText, Play, Rocket, Stethoscope, Store } from "lucide-react";

import { NEGOCIOS_COPY as copy, PEOPLE } from "../../../content/negocios";
import { siteConfig } from "../../../content/site";
import { Avatar, Chapter, DateChip, Msg, SystemNote } from "./ChatParts";
import { ChatEnhancer, Composer } from "./ChatClient";
import { negociosContactHref } from "./contact";
import { NegociosFooter } from "./NegociosShell";
import { ServiceMock } from "./Visuals";

const AUDIENCE_ICONS = { store: Store, health: Stethoscope, rocket: Rocket, building: Building2 } as const;

/** Deterministic waveform so server and client render the same bars. */
function Waveform({ seed }: { readonly seed: number }) {
  const bars = Array.from({ length: 32 }, (_, index) => {
    const value = Math.abs(Math.sin((index + 1) * (seed + 1.7)) * 0.75 + Math.sin(index * 0.6) * 0.25);
    return 18 + Math.round(value * 82);
  });
  return (
    <span className="c-voice__wave" aria-hidden="true">
      {bars.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
    </span>
  );
}

export default function NegociosPage() {
  const whatsapp = negociosContactHref();
  const { chat, ui, hero, problem, services, trust, process, plans, faq, closing } = copy;

  return (
    <div className="negocios c-app">
      <ChatEnhancer />

      {/* INDEX (desktop): the conversation as a timeline */}
      <aside className="c-side" aria-label={ui.sideIndexLabel}>
        <a className="c-side__brand" href="/">
          <span className="n-display">{copy.brand}</span>
          <small>{copy.brandTag}</small>
        </a>
        <nav className="c-topics" aria-label={ui.sectionsLabel}>
          <ol>
            {copy.topics.map((topic) => (
              <li key={topic.href}>
                <a href={topic.href}>
                  <time>{topic.time}</time>
                  <span className="c-topics__dot" aria-hidden="true" />
                  <span className="c-topics__text">
                    <strong>{topic.label}</strong>
                    <span>{topic.preview}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <a href="/solicitud" className="c-side__cta">
          <small>{ui.sideCta.time}</small>
          <strong>{ui.sideCta.label} <ArrowRight size={16} aria-hidden="true" /></strong>
        </a>
        <p className="c-side__foot"><a href={siteConfig.canonicalOrigin}>{copy.portfolioLabel} ↗</a> · <a href="/privacidad">{ui.privacy}</a></p>
      </aside>

      {/* CONVERSATION */}
      <div className="c-main">
        <header className="c-head">
          <a href="/" className="c-head__who">
            <Avatar speaker="tito" size="md" />
            <span>
              <strong>{chat.title}</strong>
              <small><i className="c-online" aria-hidden="true" />{chat.status}</small>
            </span>
          </a>
          <a className="c-btn c-btn--primary c-btn--sm c-head__cta" href="/solicitud"><span className="c-head__cta-long">{hero.formCta}</span><span className="c-head__cta-short" aria-hidden="true">{ui.headerCtaShort}</span> <ArrowRight size={16} aria-hidden="true" /></a>
        </header>

        <main id="main-content" className="c-thread">
          <div className="c-thread__inner">
            <DateChip>{chat.today}</DateChip>
            <SystemNote>🔒 {chat.notice}</SystemNote>

            {/* HERO */}
            <Chapter id="inicio" label="Inicio" hideHeading>
              <Msg from="tito" time="9:00" first>
                <p className="c-text">{hero.greeting} {hero.intro}</p>
              </Msg>
              <Msg from="tito" time="9:00" wide className="c-msg--headline">
                <h1 className="n-display c-headline">{hero.headline.map((line) => <span key={line}>{line}</span>)}</h1>
                <span className="c-sticker" aria-hidden="true">{hero.sticker}</span>
              </Msg>
              <Msg from="tito" time="9:01">
                <p className="c-text">{hero.followUp}</p>
              </Msg>
              <Msg from="tito" time="9:01" flush>
                <div className="c-contact">
                  <div className="c-contact__top">
                    <Avatar speaker="tito" size="lg" />
                    <div><strong>{hero.card.title}</strong><small>{hero.card.subtitle}</small></div>
                  </div>
                  <ul className="c-contact__stats">
                    {hero.card.stats.map((stat) => <li key={stat.label}><b className="n-display">{stat.value}</b><span>{stat.label}</span></li>)}
                  </ul>
                  <div className="c-contact__actions">
                    <a href="/solicitud">{ui.contactCardSend}</a>
                    <a href={whatsapp}>{ui.contactCardWhatsapp}</a>
                  </div>
                </div>
              </Msg>
              <div className="c-quick" data-reveal>
                <p className="visually-hidden">{hero.quickRepliesLabel}</p>
                {hero.quickReplies.map((reply) => (
                  <a key={reply.need} href={`/solicitud?need=${reply.need}`} className="c-quick__chip">{reply.label}</a>
                ))}
              </div>
            </Chapter>

            {/* PROBLEM + SERVICES */}
            <Chapter id="servicios" label="Servicios">
              {problem.messages.map((message, index) => (
                <Msg key={message} from={problem.person} time="9:02" first={index === 0}>
                  <p className="c-text">{message}</p>
                </Msg>
              ))}
              <Msg from="tito" time="9:03" first>
                <p className="c-text">{problem.reply}</p>
              </Msg>
              <Msg from="tito" time="9:03" wide>
                <p className="c-text c-text--strong">{problem.pillarsIntro}</p>
                <ol className="c-pillars">
                  {problem.pillars.map((pillar, index) => (
                    <li key={pillar.title}>
                      <span className={`c-pillars__num n-tone-${pillar.color}`}>0{index + 1}</span>
                      <span><b className="n-display">{pillar.title}</b> {pillar.detail}</span>
                    </li>
                  ))}
                </ol>
              </Msg>

              <Msg from={services.person} time="9:05" first>
                <p className="c-text">{services.question}</p>
              </Msg>
              <Msg from="tito" time="9:05" first>
                <p className="c-text">{services.reply}</p>
              </Msg>
              <div className="c-attachments" data-reveal>
                <ul aria-label={ui.servicesLabel}>
                  {services.items.map((service) => (
                    <li key={service.id} className="c-attach">
                      <div className="c-attach__thumb"><ServiceMock visual={service.visual} /></div>
                      <div className="c-attach__body">
                        <small className="c-attach__file">{service.file}.png</small>
                        <h3 className="n-display">{service.title}</h3>
                        <p>{service.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <Msg from="tito" time="9:06" reaction={services.reaction}>
                <p className="c-text c-text--strong">{services.audienceIntro}</p>
                <ul className="c-chips">
                  {services.audience.map((item) => {
                    const Icon = AUDIENCE_ICONS[item.icon];
                    return <li key={item.title}><Icon size={16} aria-hidden="true" /> {item.title}</li>;
                  })}
                </ul>
              </Msg>
            </Chapter>

            {/* TRUST */}
            <Chapter id="confianza" label="Por qué confiar en mí">
              <Msg from={trust.person} time="9:10" first>
                <p className="c-text">{trust.question}</p>
              </Msg>
              <Msg from="tito" time="9:11" first>
                <p className="c-text">{trust.reply}</p>
              </Msg>
              <Msg from="tito" time="9:11" wide forwarded={trust.forwardedLabel}>
                <p className="c-text c-text--strong">{trust.clientsLabel}</p>
                <ul className="c-clients">
                  {trust.clients.map((client) => (
                    <li key={client.name}>
                      <span className="c-clients__icon" aria-hidden="true">
                        {client.logo
                          // eslint-disable-next-line @next/next/no-img-element -- small static SVG logos
                          ? <img src={client.logo} alt="" loading="lazy" />
                          : client.monogram ?? client.name.split(" ").map((word) => word[0]).join("").slice(0, 2)}
                      </span>
                      <span>{client.name}</span>
                    </li>
                  ))}
                  <li className="c-clients__more"><span className="c-clients__icon" aria-hidden="true">+</span><span>{trust.othersLabel}</span></li>
                </ul>
              </Msg>
              <Msg from="tito" time="9:12" flush reaction={trust.reaction}>
                <a className="c-link" href={trust.toptal.url} target="_blank" rel="noopener noreferrer">
                  <span className="c-link__thumb n-display" aria-hidden="true">Toptal</span>
                  <span className="c-link__body">
                    <small>{trust.toptal.domain}</small>
                    <strong>{trust.toptal.label}</strong>
                    <span>{trust.toptal.detail}</span>
                    <em>{trust.toptal.cta} ↗</em>
                  </span>
                </a>
              </Msg>
              <Msg from="tito" time="9:12">
                <ul className="c-checks">
                  {trust.reasons.map((reason) => (
                    <li key={reason.title}><Check size={18} aria-hidden="true" /><span><b>{reason.title}.</b> {reason.detail}</span></li>
                  ))}
                </ul>
              </Msg>
            </Chapter>

            {/* PROCESS */}
            <Chapter id="proceso" label="Proceso">
              <Msg from={process.person} time="9:14" first>
                <p className="c-text">{process.question}</p>
              </Msg>
              <Msg from="tito" time="9:14" first>
                <p className="c-text">{process.reply}</p>
              </Msg>
              {process.steps.map((step, index) => (
                <Msg key={step.title} from="tito" time={`9:${15 + index}`} className="c-msg--voice">
                  <details className="c-voice">
                    <summary>
                      <span className="c-voice__play"><Play size={16} aria-hidden="true" /></span>
                      <span className="c-voice__main">
                        <span className="c-voice__title"><b className="n-display">0{index + 1} · {step.title}</b><small>{step.duration}</small></span>
                        <Waveform seed={index} />
                      </span>
                      <span className="visually-hidden">{ui.voiceTranscript}</span>
                    </summary>
                    <p className="c-voice__transcript"><small>{process.transcriptLabel}</small>{step.detail}</p>
                  </details>
                </Msg>
              ))}
              <Msg from="tito" time="9:19">
                <p className="c-text">{process.closing}</p>
              </Msg>
            </Chapter>

            {/* PLANS */}
            <Chapter id="planes" label="Planes">
              <Msg from={plans.person} time="9:20" first>
                <p className="c-text">{plans.question}</p>
              </Msg>
              <Msg from="tito" time="9:21" first>
                <p className="c-text">{plans.reply}</p>
              </Msg>
              <div className="c-docs" data-reveal>
                <ul>
                  {plans.items.map((plan) => {
                    const featured = "featured" in plan && plan.featured;
                    return (
                      <li key={plan.id} className={`c-doc${featured ? " c-doc--featured" : ""}`}>
                        <div className="c-doc__head">
                          <span className="c-doc__icon"><FileText size={20} aria-hidden="true" /></span>
                          <span><b>{plans.docLabel} · {plan.name}.pdf</b><small>{ui.docMeta}</small></span>
                          {featured ? <em className="c-doc__badge">{plans.featuredLabel}</em> : null}
                        </div>
                        <div className="c-doc__body">
                          <h3 className="n-display">{plan.name}</h3>
                          <p>{plan.forWho}</p>
                          <p className="c-doc__price">
                            {plan.fromPrice ? <><small>{plans.fromLabel}</small> <b className="n-display">{plan.fromPrice}</b></> : <b>{plans.quoteLabel}</b>}
                          </p>
                          <ul>
                            {plan.includes.map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}
                          </ul>
                        </div>
                        <a className="c-doc__cta" href={`/solicitud?plan=${plan.id}`}>{plans.cta} <ArrowRight size={16} aria-hidden="true" /></a>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <SystemNote>{plans.note}</SystemNote>
            </Chapter>

            {/* FAQ */}
            <Chapter id="preguntas" label="Preguntas frecuentes">
              <Msg from="tito" time="9:25" first>
                <p className="c-text">{faq.intro}</p>
              </Msg>
              <div className="c-faq">
                {faq.items.map((item, index) => {
                  const asker = (["laura", "camilo", "marta", "andres", "laura"] as const)[index % 5];
                  return (
                    <details key={item.q} className="c-faq__item" data-reveal>
                      <summary className="c-row c-row--in c-row--first">
                        <span className="c-row__avatar"><Avatar speaker={asker} size="sm" /></span>
                        <span className="c-msg c-msg--in c-msg--tail c-msg--ask">
                          <span className={`c-msg__name n-tone-${PEOPLE[asker].color}`}>{PEOPLE[asker].name}</span>
                          <span className="c-text">{item.q}</span>
                          <span className="c-msg__hint" aria-hidden="true">{ui.faqHint}</span>
                        </span>
                      </summary>
                      <div className="c-row c-row--out c-row--first">
                        <div className="c-msg c-msg--out c-msg--tail"><p className="c-text">{item.a}</p></div>
                      </div>
                    </details>
                  );
                })}
              </div>
            </Chapter>

            {/* CLOSING */}
            <section className="c-chapter c-closing" aria-labelledby="closing-title">
              <div className="c-row c-row--out c-row--first" data-reveal>
                <div className="c-msg c-msg--out c-msg--tail c-typing" role="img" aria-label={copy.chat.typing}><i /><i /><i /></div>
              </div>
              <Msg from="tito" time="9:30" wide className="c-msg--closing">
                <h2 id="closing-title" className="c-text c-text--big">{closing.message}</h2>
                <div className="c-actions">
                  <a className="c-btn c-btn--primary" href="/solicitud">{closing.cta} <ArrowRight size={18} aria-hidden="true" /></a>
                  <a className="c-btn c-btn--ghost" href={whatsapp}>{closing.alt}</a>
                </div>
              </Msg>
            </section>
          </div>

          <NegociosFooter big />
        </main>

        <div className="c-composer-wrap">
          <Composer placeholder={chat.composerPlaceholder} sendLabel={chat.composerSend} whatsappHref={whatsapp} />
        </div>
      </div>
    </div>
  );
}
