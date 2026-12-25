import { ongoingIntro, ongoingProjects, webProjects, webProjectsIntro, webStack, type Capture, type WebProject } from "./content";
import { ExternalLink, Title } from "./ui";

/* The page inside a device. index.css scrolls the long capture as the visitor scrolls. */
function Screen({ capture }: { capture: Capture }) {
  return (
    <span className="screen">
      <img alt={capture.alt} decoding="async" height={capture.height} loading="lazy" src={capture.src} width={capture.width} />
    </span>
  );
}

function Laptop({ capture }: { capture: Capture }) {
  return (
    <span className="laptop">
      <span className="lid">
        <Screen capture={capture} />
      </span>
      <span className="base" />
    </span>
  );
}

/* Devices on a pool of light. The whole rig links to the site; the text link next to it is the one for keyboards. */
function Rig({ site }: { site: WebProject }) {
  return (
    <a className={"rig" + (site.phone ? " has-phone" : "")} href={site.url} rel="noreferrer" tabIndex={-1} target="_blank">
      <Laptop capture={site.desktop} />
      {site.phone && (
        <span className="phone">
          <Screen capture={site.phone} />
        </span>
      )}
    </a>
  );
}

/* Client sites. On large screens each one pins for a while and the next slides over it. */
export function ClientWork() {
  return (
    <section aria-labelledby="projects-heading" className="pt-20 md:pt-32" data-nav="projects" id="projects">
      <div className="shell grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
        <Title className="md:col-span-6" id="projects-heading">Live client work</Title>
        <div className="max-w-[60ch] text-ash md:col-span-6 lg:col-span-5 lg:col-start-8" data-reveal="">
          <p>{webProjectsIntro}</p>
          <p className="mt-3">Built with {webStack.join(", ")}.</p>
        </div>
      </div>
      <div>
        {webProjects.map((site) => (
          <article className="scene" key={site.title}>
            <div className="scene-pin">
              <div className="shell scene-grid">
                <Rig site={site} />
                <div className="scene-text">
                  <h3 className="scene-title">{site.title}</h3>
                  <p className="mt-3 text-ash">{site.place}</p>
                  <p className="mt-6 max-w-[60ch]">{site.summary}</p>
                  <ul className="mt-7 grid gap-x-6 text-ash min-[340px]:grid-cols-2">
                    {site.features?.map((feature) => (
                      <li className="border-t border-line py-2.5" key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <p className="mt-8">
                    <ExternalLink className="button" href={site.url}>Visit site</ExternalLink>
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SoloDemos() {
  return (
    <section aria-labelledby="demos-heading" className="bg-coal" data-nav="projects">
      <div className="shell py-24 md:py-32">
        <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <Title className="md:col-span-6" id="demos-heading">Building solo now</Title>
          <p className="max-w-[60ch] text-ash md:col-span-6 lg:col-span-5 lg:col-start-8" data-reveal="">{ongoingIntro}</p>
        </div>
        <div className="mt-12 grid gap-20 md:mt-16 md:grid-cols-2 md:gap-12 lg:gap-20">
          {ongoingProjects.map((site) => (
            <article key={site.title}>
              <Rig site={site} />
              <div className="mt-9" data-reveal="">
                <h3 className="subtitle">{site.title}</h3>
                <p className="mt-2 text-ash">
                  {site.place}. <span className="text-bone">{site.status}.</span>
                </p>
                <p className="mt-4 max-w-[60ch]">{site.summary}</p>
                {site.stack && <p className="mt-3 max-w-[60ch] text-ash">Built with {site.stack.join(", ")}.</p>}
                <p className="mt-3">
                  <ExternalLink href={site.url}>{site.linkLabel ?? "Visit site"}</ExternalLink>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
