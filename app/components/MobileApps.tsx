import { Link } from "@remix-run/react";
import {
  MOBILE_APPS_PATH,
  mobileProjectPath,
  mobileProjects,
  type MobileAppListing,
  type MobileProject,
} from "~/data/mobileApps";

/* ------------------------------------------------------------------ */
/* Store buttons                                                       */
/* ------------------------------------------------------------------ */

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
    </svg>
  );
}

const STORE_BUTTON =
  "inline-flex items-center gap-2.5 rounded-lg bg-gray-900 px-3.5 py-2 text-white transition-colors hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function StoreButtons({ app }: { app: MobileAppListing }) {
  return (
    <div className="flex flex-wrap gap-2">
      {app.appStoreUrl && (
        <a
          href={app.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={STORE_BUTTON}
          aria-label={`Download ${app.name} on the App Store`}
        >
          <AppleIcon />
          <span className="flex flex-col leading-none">
            <span className="text-[10px] text-gray-300">Download on the</span>
            <span className="text-sm font-semibold">App Store</span>
          </span>
        </a>
      )}
      {app.googlePlayUrl && (
        <a
          href={app.googlePlayUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={STORE_BUTTON}
          aria-label={`Get ${app.name} on Google Play`}
        >
          <GooglePlayIcon />
          <span className="flex flex-col leading-none">
            <span className="text-[10px] text-gray-300">Get it on</span>
            <span className="text-sm font-semibold">Google Play</span>
          </span>
        </a>
      )}
    </div>
  );
}

/** Short "iOS & Android" style label for an app. */
function platformLabel(app: MobileAppListing) {
  return [app.appStoreUrl && "iOS", app.googlePlayUrl && "Android"].filter(Boolean).join(" & ");
}

/* ------------------------------------------------------------------ */
/* Full showcase (used on /portfolio/mobile-apps)                      */
/* ------------------------------------------------------------------ */

function PhoneScreenshot({
  src,
  alt,
  width,
  height,
  eager,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  eager: boolean;
}) {
  return (
    <li className="w-40 shrink-0 snap-start xs:w-44 sm:w-48">
      <div className="overflow-hidden rounded-[1.6rem] border-[5px] border-gray-900 bg-gray-900 shadow-lg">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="block h-auto w-full rounded-[1.2rem]"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    </li>
  );
}

function AppBlock({ app, eager }: { app: MobileAppListing; eager: boolean }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm xs:p-6">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img
            src={app.icon}
            alt={`${app.name} app icon`}
            width={64}
            height={64}
            className="h-14 w-14 shrink-0 rounded-2xl border border-gray-200 xs:h-16 xs:w-16"
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-800 xs:text-xl">{app.name}</h3>
            <p className="text-sm text-gray-500">
              {app.audience} · {platformLabel(app)}
            </p>
          </div>
        </div>
        <StoreButtons app={app} />
      </div>

      {/* Horizontal, swipeable on phones; wraps into a row on wide screens. */}
      <ul
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 xs:-mx-6 xs:px-6"
        aria-label={`${app.name} screenshots`}
      >
        {app.screenshots.map((shot, index) => (
          <PhoneScreenshot key={shot.src} {...shot} eager={eager && index < 2} />
        ))}
      </ul>
    </div>
  );
}

export function MobileProjectShowcase({
  project,
  priority = false,
}: {
  project: MobileProject;
  priority?: boolean;
}) {
  return (
    <article id={project.id} className="scroll-mt-24">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary xs:text-sm">
        {project.category} · {project.year}
      </p>
      <h2 className="mb-3 font-raleway text-2xl font-bold text-gray-800 xs:text-3xl sm:text-4xl">
        {project.name}
      </h2>
      <p className="mb-6 max-w-3xl text-base leading-relaxed text-gray-700 xs:text-lg">
        {project.tagline}
      </p>

      <div className="mb-8 max-w-3xl">
        {project.overview.map((paragraph) => (
          <p
            key={paragraph.slice(0, 40)}
            className="mb-4 text-sm leading-relaxed text-gray-600 xs:text-base"
          >
            {paragraph}
          </p>
        ))}
        {project.stack && project.stack.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Built with">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>

      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-800">
        What I built
      </h3>
      <ul className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {project.highlights.map((highlight) => (
          <li
            key={highlight.title}
            className="rounded-lg border border-gray-200 bg-white p-5 transition-colors hover:border-primary"
          >
            <h4 className="mb-2 text-base font-semibold text-gray-800">{highlight.title}</h4>
            <p className="text-xs leading-relaxed text-gray-600 xs:text-sm">{highlight.body}</p>
          </li>
        ))}
      </ul>

      <div className="space-y-6">
        {project.apps.map((app, index) => (
          <AppBlock key={app.name} app={app} eager={priority && index === 0} />
        ))}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Compact teaser (used on /portfolio and the mobile service page)     */
/* ------------------------------------------------------------------ */

export function MobileAppsTeaser({
  heading = "Mobile apps",
  intro = "iOS and Android apps I've built and shipped to the App Store and Google Play.",
  className = "bg-gray-50",
}: {
  heading?: string;
  intro?: string;
  className?: string;
}) {
  return (
    <section className={`py-12 xs:py-16 ${className}`} aria-labelledby="mobile-apps-teaser">
      <div className="container mx-auto px-3 xs:px-4">
        <div className="mb-10 text-center">
          <h2
            id="mobile-apps-teaser"
            className="mb-4 text-2xl font-bold text-gray-800 xs:text-3xl sm:text-4xl"
          >
            {heading}
          </h2>
          <div className="mx-auto mb-4 h-1 w-16 bg-primary xs:w-20" />
          <p className="mx-auto max-w-2xl text-sm text-gray-600 xs:text-base sm:text-lg">
            {intro}
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {mobileProjects.map((project) => (
            <div
              key={project.id}
              className="relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="flex items-end justify-center gap-3 bg-gradient-to-b from-primary/15 to-primary/5 px-4 pt-6">
                {project.apps
                  .flatMap((app) => app.screenshots.slice(0, 2))
                  .slice(0, 3)
                  .map((shot) => (
                    <div
                      key={shot.src}
                      className="h-48 w-24 overflow-hidden rounded-t-2xl border-[4px] border-b-0 border-gray-900 bg-gray-900 xs:h-56 xs:w-28"
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        className="h-auto w-full rounded-t-xl"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ))}
              </div>

              <div className="flex flex-1 flex-col p-5 xs:p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {project.apps.map((app) => (
                      <img
                        key={app.icon}
                        src={app.icon}
                        alt=""
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-xl border-2 border-white shadow-sm"
                        loading="lazy"
                        decoding="async"
                      />
                    ))}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      <Link
                        to={mobileProjectPath(project)}
                        className="after:absolute after:inset-0 hover:text-primary"
                      >
                        {project.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-gray-500">
                      {project.category} ·{" "}
                      {project.apps.length > 1
                        ? `${project.apps.length} apps`
                        : platformLabel(project.apps[0])}
                    </p>
                  </div>
                </div>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-600">
                  {project.tagline}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  View app
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to={MOBILE_APPS_PATH}
            className="inline-block rounded-full border border-primary px-8 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            See all mobile work
          </Link>
        </div>
      </div>
    </section>
  );
}
