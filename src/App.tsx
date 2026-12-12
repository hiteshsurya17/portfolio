import './App.css'

const base = import.meta.env.BASE_URL

const links = [
  { label: 'Resume', href: `${base}Hitesh_resume_0825.pdf` },
  { label: 'Certifications', href: 'https://www.credly.com/users/hitesh-chowdary-suryadevara/badges#credly' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hitesh-chowdary-suryadevara/' },
  { label: 'GitHub', href: 'https://github.com/hiteshsurya17' },
]

type Project = {
  index: string
  title: string
  href: string
  link: string
  image: string
  alt: string
  width: number
  height: number
  fit: 'cover' | 'contain'
  well: string
  featured?: boolean
  flip?: boolean
  summary: string
  points: string[]
  tags: string[]
}

const projects: Project[] = [
  {
    index: '01',
    title: 'BigCatAtlas',
    href: 'https://bigcatatlas.com',
    link: 'bigcatatlas.com',
    image: 'bigcatatlas.jpg',
    alt: 'BigCatAtlas globe showing big-cat ranges across Africa, with species, population, forest, reserves, and roads layers',
    width: 1600,
    height: 912,
    fit: 'cover',
    well: 'bg-[#c5d0d8]',
    featured: true,
    summary:
      'A public globe of where seven big cats still live — tiger, lion, leopard, jaguar, snow leopard, cheetah, and cougar — set beside human population and forest. React, Vite, and MapLibre GL on the front. A separate Python pipeline turns IUCN ranges, WorldPop, and Hansen forest change into static GeoJSON and raster tiles, so the map does not need a live GIS server.',
    points: [
      'Globe or flat map, with layers for people, ranges, forest cover and loss, reserves, and roads',
      'Forest-only ranges trim tiger and jaguar habitat to remaining canopy',
      'Species cards with published wild population figures',
      'Open to anyone — no account, no dashboard',
    ],
    tags: ['React', 'MapLibre GL', 'Vite', 'Python'],
  },
  {
    index: '02',
    title: 'CustomMaps',
    href: 'https://custommaps.io',
    link: 'custommaps.io',
    image: 'custommaps.png',
    alt: 'CustomMaps editor showing a population-density map of South America',
    width: 1440,
    height: 900,
    fit: 'contain',
    well: 'bg-[#171c27]',
    flip: true,
    summary:
      'Map editor for presentation maps. React, Vite, and Zustand on the client, FastAPI and PostgreSQL on the API. Basemap and region GeoJSON ship over a CDN so clients fetch geometry without bloating the bundle, and the language-model assistant is rate-limited in production.',
    points: [
      'Natural-language prompts become fills, palettes, structured legends, and titles',
      'Brush painting, map themes, on-map legends, labels, borders, undo and redo',
      'Export presentation-ready PNG and SVG for slides and reports',
    ],
    tags: ['React', 'Zustand', 'FastAPI', 'PostgreSQL'],
  },
  {
    index: '03',
    title: 'GeoJSON Editor',
    href: 'https://geojsoneditor.com',
    link: 'geojsoneditor.com',
    image: 'Geojson.png',
    alt: 'GeoJSON Editor with a map of Africa and a sidebar for importing and styling geometries',
    width: 1440,
    height: 900,
    fit: 'contain',
    well: 'bg-[#e7eef2]',
    summary:
      'Browser editor for creating, editing, and validating GeoJSON on an interactive map. Built for developers and analysts who need quick geometry edits without a heavy desktop GIS stack.',
    points: [
      'Interactive map and JSON editing in one workflow',
      'Draw, tweak, and inspect geometries with instant visual feedback',
      'Lightweight web app focused on day-to-day GIS work',
    ],
    tags: ['Leaflet', 'GeoJSON', 'OpenStreetMap'],
  },
]

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5">
      <path d="M3.2 10.8 10.8 3.2M5 3.2h5.8V9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function TextLink({ href, children, className = '' }: { href: string; children: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`text-sm font-medium text-body transition-colors hover:text-moss ${className}`}
    >
      {children}
    </a>
  )
}

function ProjectBody({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-6 p-6 sm:p-8 md:p-10">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-serif text-sm italic text-moss">{project.index}</p>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Live</p>
      </div>
      <div className="space-y-4">
        <h3 className="font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-moss">
            {project.title}
          </a>
        </h3>
        <p className="text-base leading-relaxed text-body sm:text-[1.05rem]">{project.summary}</p>
      </div>
      <ul className="space-y-2.5 text-sm leading-relaxed text-body sm:text-[0.95rem]">
        {project.points.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="mt-[0.7em] h-px w-4 shrink-0 bg-moss" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-medium text-body">
            {tag}
          </span>
        ))}
      </div>
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-moss"
      >
        {project.link}
        <Arrow />
      </a>
    </div>
  )
}

function ProjectMedia({ project, className = '' }: { project: Project; className?: string }) {
  return (
    <div className={`flex items-center justify-center overflow-hidden ${project.well} ${className}`}>
      <img
        src={`${base}${project.image}`}
        alt={project.alt}
        width={project.width}
        height={project.height}
        className={
          project.fit === 'cover'
            ? 'h-full w-full object-cover'
            : 'h-auto w-full object-contain p-3 sm:p-4'
        }
      />
    </div>
  )
}

function App() {
  return (
    <div id="top" className="min-h-screen bg-paper font-sans text-ink">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
          <a href="#top" className="font-serif text-xl font-medium tracking-tight">
            Hitesh
          </a>
          <nav className="flex items-center gap-5" aria-label="Primary">
            <a href="#work" className="text-sm font-medium text-body transition-colors hover:text-moss">
              Work
            </a>
            <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
            <div className="hidden items-center gap-5 sm:flex">
              {links.map((item) => (
                <TextLink key={item.label} href={item.href}>
                  {item.label}
                </TextLink>
              ))}
            </div>
          </nav>
        </div>
        <div className="flex gap-5 overflow-x-auto border-t border-line/70 px-5 py-2.5 sm:hidden">
          {links.map((item) => (
            <TextLink key={item.label} href={item.href} className="shrink-0">
              {item.label}
            </TextLink>
          ))}
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="hero-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black_30%,transparent)]" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-12 md:gap-12 md:px-8 md:py-20">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-moss">
                Forward deployed engineer
              </p>
              <h1 className="mt-4 font-serif text-[2.7rem] font-medium leading-[0.96] tracking-tight sm:text-6xl md:text-7xl">
                Hitesh Chowdary
                <span className="mt-1 block italic text-ink/90">Suryadevara</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-body sm:text-lg">
                I’m a forward deployed engineer. I am building enterprise AI applications for IT and revenue, with cloud and
                DevOps experience in how those systems are deployed and run. I also build on my own, and lately
                that has been maps.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-moss"
                >
                  Resume
                </a>
                <a
                  href={links[2].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-moss hover:text-moss"
                >
                  LinkedIn
                </a>
                <a
                  href={links[3].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-moss hover:text-moss"
                >
                  GitHub
                </a>
              </div>
            </div>

            <figure className="md:col-span-5">
              <div className="overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-[0_24px_60px_-36px_rgba(26,24,20,0.55)]">
                <img
                  src={`${base}hitesh_dp.png`}
                  alt="Hitesh Chowdary Suryadevara"
                  className="aspect-[5/4] w-full object-cover object-[center_22%] md:aspect-[4/5]"
                />
              </div>
            </figure>
          </div>
        </section>

        <section id="work" className="scroll-mt-24 mx-auto max-w-6xl border-t border-line px-5 py-16 md:px-8 md:py-24">
          <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
            <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">Maps in public</h2>
            <p className="hidden max-w-xs text-right text-sm leading-relaxed text-muted md:block">
              Three live tools — a wildlife atlas, a presentation map builder, and a GeoJSON editor.
            </p>
          </div>

          <div className="flex flex-col gap-8 md:gap-10">
            {projects.map((project) =>
              project.featured ? (
                <article key={project.title} className="overflow-hidden rounded-[1.75rem] border border-line bg-card">
                  <ProjectMedia project={project} className="aspect-[16/9]" />
                  <div className="grid md:grid-cols-2">
                    <div className="flex flex-col gap-5 border-line p-6 sm:p-8 md:border-r md:p-10">
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-serif text-sm italic text-moss">{project.index}</p>
                        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Live</p>
                      </div>
                      <h3 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                        <a href={project.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-moss">
                          {project.title}
                        </a>
                      </h3>
                      <p className="text-base leading-relaxed text-body sm:text-[1.05rem]">{project.summary}</p>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex w-fit items-center gap-1.5 pt-2 text-sm font-semibold text-moss"
                      >
                        {project.link}
                        <Arrow />
                      </a>
                    </div>
                    <div className="flex flex-col gap-6 p-6 sm:p-8 md:p-10">
                      <ul className="space-y-3 text-sm leading-relaxed text-body sm:text-[0.95rem]">
                        {project.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span className="mt-[0.7em] h-px w-4 shrink-0 bg-moss" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-medium text-body">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ) : (
                <article key={project.title} className="overflow-hidden rounded-[1.75rem] border border-line bg-card">
                  <div className="grid md:grid-cols-2 md:items-start">
                    <ProjectMedia
                      project={project}
                      className={project.flip ? 'md:order-2' : ''}
                    />
                    <ProjectBody project={project} />
                  </div>
                </article>
              ),
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p className="font-serif text-lg">Hitesh Chowdary Suryadevara</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((item) => (
              <TextLink key={item.label} href={item.href}>
                {item.label}
              </TextLink>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
