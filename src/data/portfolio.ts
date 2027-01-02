import type {
  ContactMethod,
  FeaturedProject,
  NavigationItem,
  OpenSourceContribution,
  Profile,
  ProjectRailItem,
  SelfHostedDemos,
  SkillLane,
} from '../types/portfolio'

const githubProfileUrl = 'https://github.com/MaciejZiel'
const linkedInUrl =
  'https://www.linkedin.com/in/maciej-zieli%C5%84ski-28669b3a4/'

export const navigationItems: NavigationItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Open source', href: '#open-source' },
  { label: 'Stack', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const profile: Profile = {
  name: 'Maciej Zieliński',
  headline: 'Software Engineer | Python / Applied AI',
  intro:
    'I like turning complex workflows into clear, dependable tools. I care about solid APIs, predictable runtime behavior, and interfaces that make software easier to understand and use.',
  summary:
    'I’m a software developer and fourth-year Computer Science student at PJATK in Warsaw. I build reliable backend systems and practical software, with a focus on Python, applied AI, computer vision, and real-time data.',
  availability: 'Open to software engineering internships and junior roles focused on Python, backend, and applied AI.',
  location: 'Warsaw, Poland',
  education: 'PJATK, 4th year Computer Science',
  focusAreas: [
    'Backend systems with clear data boundaries, authentication, and domain logic.',
    'Applied AI workflows that need retrieval, orchestration, and runtime control.',
    'Projects built with testing, Docker, and maintainable structure in mind.',
  ],
  socialLinks: [
    {
      label: 'GitHub',
      href: githubProfileUrl,
      icon: 'github',
      external: true,
    },
    {
      label: 'LinkedIn',
      href: linkedInUrl,
      icon: 'linkedin',
      external: true,
    },
  ],
}

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'pytest-queryguard',
    category: 'Open-source developer tool',
    headline: 'A pytest plugin that fails tests which hide N+1 queries, for SQLAlchemy 2 and the Django ORM.',
    context:
      'A published Python package for teams that use SQLAlchemy 2 or Django: it watches the SQL a test sends and turns silent performance problems into failing tests, with nothing to import or configure.',
    summary:
      'pytest-queryguard counts the statements each test sends, recognises the N+1 pattern, enforces per-test query and time budgets and, with the opt-in index check, plans every distinct SELECT to find reads that no index serves. A failure names the offending line and suggests the fix, such as selectinload or CREATE INDEX.',
    challenge:
      'A test can pass while the code behind it sends 101 queries for 100 rows. The hard part was reporting this precisely enough to trust: no noise on harmless repetition, and no race conditions in the cached catalog the index check relies on.',
    outcome:
      'Version 1.6.0 is on PyPI with CI across Python 3.10 to 3.15 and Django 5.2 to 6.1. Running it on the test suites of other open-source projects found N+1 queries that were fixed upstream, in Apache Superset, pretix, Galaxy, ArchiveBox and django-debug-toolbar among others.',
    details: [
      'N+1 detection, repeated-statement and column-reload checks, and query and time budgets for sync, async, FastAPI and Django test setups, with the call site in every message.',
      'Opt-in missing-index check that proposes the CREATE INDEX, on PostgreSQL 16+, SQLite, MySQL and MariaDB; the database plans each distinct SELECT and the test data is left untouched.',
      'A baseline so only new findings fail, SARIF output for GitHub code scanning with a ready GitHub Action, and record_queries() for asserting on the queries a block sent.',
    ],
    technologies: [
      'Python',
      'pytest',
      'SQLAlchemy 2',
      'Django',
      'PostgreSQL',
      'asyncpg',
      'GitHub Actions',
      'PyPI',
      'mypy --strict',
    ],
    repositoryUrl: 'https://github.com/MaciejZiel/pytest-queryguard',
    repositoryLabel: 'Source code',
    repositoryNote:
      'Install with pip install pytest-queryguard. Source, changelog, documentation and design notes are in the repository.',
    stageLabel: 'Published package',
    status: 'v1.6.0 on PyPI / open source',
    year: '2026',
    theme: 'steel',
    visualization: 'query-log',
    metrics: [
      { label: 'Release', value: 'v1.6.0 on PyPI' },
      { label: 'Quality bar', value: 'mypy --strict, coverage-gated CI' },
      { label: 'Runs on', value: 'Python 3.10-3.15, SQLAlchemy 2, Django 5.2+' },
    ],
    artifactTitle: 'How a failing test is found',
    artifactSummary:
      'The plugin listens to SQLAlchemy events or Django’s database wrappers, groups the statements of each test, and judges them after the test body has run.',
    artifactLanes: [
      {
        label: 'Collect',
        summary: 'Every statement a test sends is recorded with the line of code that caused it.',
        items: ['SQLAlchemy events', 'Django wrappers', 'Call sites'],
      },
      {
        label: 'Judge',
        summary: 'Repeated statements and budget overruns become readable failures.',
        items: ['N+1 detection', 'Query budgets', 'Fix suggestions'],
      },
      {
        label: 'Verify',
        summary: 'Optionally, the database itself says whether a query reads a whole table.',
        items: ['EXPLAIN in a savepoint', 'Missing-index hints', 'asyncpg support'],
      },
    ],
  },
  {
    name: 'Undercut',
    category: 'Full-stack web service',
    headline: 'A Formula 1 stats and analysis site with every season since 1950, race replay and a podium prediction game.',
    context:
      'An unofficial, non-commercial fan project built as a production service: real data, accounts, scheduled syncs and its own deployment.',
    summary:
      'Browse every season, driver and constructor since 1950, then open a race from 2023 onwards for lap-by-lap positions, lap times, tyre strategy, pit stops, weather and race control messages, or play it back with a timeline at up to 60x. Signed-in users follow drivers, pick the podium before qualifying and compete in global and private leagues. Results and standings update themselves after each session.',
    challenge:
      'Several modules react to the same real-world fact, a session finishing: standings, prediction scores, cache purges and e-mails. Doing that without a message broker, and without ever recording a result without its follow-up work, shaped the whole backend.',
    outcome:
      'Running in production at undercut.maciejzielinski.dev. The repository holds more than 1,000 backend and frontend tests, and CI runs the type checker, a 90% backend coverage gate, a dependency audit and browser tests against the full stack.',
    details: [
      'Django modular monolith; modules never import each other\'s models, import-linter enforces it in CI, and they communicate through events written to a PostgreSQL transactional outbox in the same transaction as the data change. Delivery is at-least-once, tracked per handler, and every handler is idempotent.',
      'Google sign-in is a small OpenID Connect client on the standard library with state, nonce and PKCE, written to avoid a new dependency. Accounts link only to verified e-mail addresses.',
      'Analytics come from OpenF1; track outlines are drawn from the x/y positions of the winner\'s clean lap. The frontend is Next.js with tag-based cache purges triggered by data events.',
      'Production runs on a home server without Docker: PostgreSQL, gunicorn, the outbox worker, the scheduler and Next.js as supervised processes behind nginx and a Cloudflare Tunnel, with a documented deploy and rollback runbook.',
    ],
    technologies: [
      'Python',
      'Django 6',
      'DRF',
      'PostgreSQL',
      'Next.js',
      'TypeScript',
      'Tailwind',
      'ECharts',
      'TanStack Query',
      'GitHub Actions',
    ],
    repositoryUrl: 'https://github.com/MaciejZiel/undercut',
    repositoryLabel: 'Source code',
    repositoryNote:
      'Architecture notes, decision records, the event catalog and the deployment runbook are in the repository.',
    liveDemoUrl: 'https://undercut.maciejzielinski.dev',
    stageLabel: 'Outbox pipeline',
    status: 'Live / self-hosted',
    year: '2026',
    theme: 'steel',
    metrics: [
      { label: 'Data', value: 'Jolpica-F1 since 1950, OpenF1 from 2023' },
      { label: 'Backend', value: 'Django 6, PostgreSQL outbox, no broker' },
      { label: 'Quality bar', value: 'Over 1,000 tests, 90% coverage gate' },
    ],
    artifactTitle: 'From a finished session to an e-mail',
    artifactSummary:
      'Every step is an event in the outbox, written in the same transaction as the data it describes, so nothing is recorded without its follow-up work.',
    artifactLanes: [
      {
        label: 'Sync',
        summary: 'A scheduler asks for results after each session ends; the worker claims the event and imports results and standings.',
        items: ['Scheduler', 'Jolpica API', 'OpenF1 backfill'],
      },
      {
        label: 'React',
        summary: 'Independent modules handle the same event and can be retried one by one.',
        items: ['Prediction scoring', 'Idempotent handlers', 'Per-handler retries'],
      },
      {
        label: 'Publish',
        summary: 'Only the pages affected by the new data are purged from the cache, and opted-in users get one e-mail per round.',
        items: ['Cache tag purge', 'Post-race e-mail', 'Exactly once per user'],
      },
    ],
  },
  {
    name: 'Contrail',
    category: 'Real-time data app',
    headline:
      'A live flight tracker where aircraft glide on a WebGL map and every flight shows its whole track and the route ahead.',
    context:
      'A self-hosted air-traffic map built on ADSB.lol data: a fast map for browsing traffic, plus a panel for any single flight.',
    summary:
      'Every aircraft is drawn on its own WebGL layer and extrapolated each frame from its track and ground speed, so nothing jumps between updates. Click one to see a photo of it, its route, live altitude and speed with history, the track flown since take-off and the dashed route ahead with an arrival estimate. Search finds flights, airports and airlines, airport cards show decoded weather, and filters narrow the picture.',
    challenge:
      'The public ADSB.lol feed answers a limited circle per request and often says 429, so the server fetches small tiles under a request budget and shares them between viewers. The map has to stay smooth and honest about how old each area is, and no source provides a complete trace, so the track is the server’s own record of what it has seen.',
    outcome:
      'A map that stays smooth with thousands of aircraft, a photo for every aircraft (the exact airframe, a representative type photo, or an illustration), and a compact binary API that costs a 304 for unchanged areas. Its README states the data limits plainly.',
    details: [
      'WebGL2 aircraft layer on MapLibre with dead reckoning, corrections eased in over 1.5 s, and one representative aircraft per grid cell when zoomed far out.',
      'Flight panel with photo, route, history charts, the whole track since take-off and the route ahead, plus search, airports with METAR and TAF, and filters that live in the URL.',
      'Pure-Python Starlette server with a shared tile cache, SQLite track checkpoints and no native wheels, documented for self-hosting on a small always-on server.',
    ],
    technologies: [
      'Python',
      'Starlette',
      'Svelte 5',
      'TypeScript',
      'MapLibre GL',
      'WebGL2',
      'SQLite',
      'Playwright',
    ],
    repositoryUrl: 'https://github.com/MaciejZiel/contrail',
    repositoryLabel: 'Source code',
    repositoryNote:
      'Self-hosted on a home server. Data from ADSB.lol, credited in the app.',
    liveDemoUrl: 'https://contrail.maciejzielinski.dev',
    stageLabel: 'Live data route',
    status: 'Live demo / self-hosted',
    year: '2026',
    theme: 'vision',
    visualization: 'flight-route',
    metrics: [
      { label: 'Live feed', value: 'ADSB.lol, tiled and budgeted' },
      { label: 'Rendering', value: 'WebGL2 with dead reckoning' },
      { label: 'Per flight', value: 'Photo, track since take-off, route ahead' },
    ],
    artifactTitle: 'Live position pipeline',
    artifactSummary:
      'One polite fetcher feeds a shared tile cache; the browser turns compact binary tiles into moving aircraft.',
    artifactLanes: [
      {
        label: 'Sources',
        summary: 'Aircraft positions arrive in 5 degree tiles, fetched under a request budget that backs off on 429.',
        items: ['ADSB.lol tiles', 'Request budget', 'Reference data'],
      },
      {
        label: 'Tracks',
        summary: 'The server keeps compact tiles and the track of each flight it has seen.',
        items: ['32-byte records', 'Track since take-off', 'SQLite checkpoints'],
      },
      {
        label: 'Map',
        summary: 'The browser extrapolates every aircraft each frame and opens a panel per flight.',
        items: ['WebGL2 layer', 'Dead reckoning', 'Photo, route, ETA'],
      },
    ],
  },
  {
    name: 'Reroute',
    category: 'Live transit app and delay model',
    headline:
      'A live Warsaw tram and bus map: click a stop, pick a line, see the vehicles and how late they are.',
    context:
      'Built around one question, is my tram or bus coming and is it late, on the Warsaw timetable and the live GTFS-Realtime vehicle feed.',
    summary:
      'Click a stop to see every line that serves it with the next departures. Pick a line to see its route and its moving vehicles, outlined by delay, then click a vehicle for its delay against the timetable and its next stops. Underneath, a collector writes every vehicle observation and stop arrival to PostgreSQL with PostGIS, feeding a delay-prediction model that shows its reasoning and an 80% range for each stop.',
    challenge:
      'A delay is only meaningful if the live vehicle is matched to the right timetable trip. After-midnight trips, the daylight-saving night, loop lines, stale positions and gaps in the feed all break naive matching, so each case is covered by tests.',
    outcome:
      'A working live map with a delay model on top. On a held-out last hour the model\'s mean error is about 41 seconds against 44 for simply keeping the current delay, around 9% lower, and its 80% range covers about 80% of outcomes. That is one evening of data, and the app says so.',
    details: [
      'Stop, line and vehicle in three steps, with a bottom sheet on small screens and a switch that limits a line to the vehicles still heading to your stop.',
      'A separate collector polls the feeds every 20 seconds and stores observations, derived arrival events and service alerts, with partitions, retention and replay of raw snapshots.',
      'FastAPI backend with a PostGIS schema, a React and MapLibre frontend, and CI that runs the database tests against a PostGIS service.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'SQLAlchemy 2',
      'PostgreSQL',
      'PostGIS',
      'React',
      'TypeScript',
      'MapLibre GL',
      'GTFS-Realtime',
      'Docker',
    ],
    repositoryNote:
      'The source is private. The app includes the LightGBM delay model with a persistence baseline, per-prediction explanations and a documented evaluation, plus the live app, the collector and the training pipeline.',
    liveDemoUrl: 'https://reroute.maciejzielinski.dev',
    stageLabel: 'Transit pipeline',
    status: 'Live demo / self-hosted',
    year: '2026',
    theme: 'track',
    metrics: [
      { label: 'Live data', value: 'GTFS timetable + GTFS-Realtime' },
      { label: 'Storage', value: 'PostgreSQL 16 + PostGIS' },
      { label: 'Model', value: 'LightGBM, about 9% lower error' },
    ],
    artifactTitle: 'From feed to prediction',
    artifactSummary:
      'The same recorded observations drive the live view and train the delay model.',
    artifactLanes: [
      {
        label: 'Ingest',
        summary: 'A collector polls the realtime feeds and stores every observation next to the imported timetable.',
        items: ['GTFS-Realtime feeds', 'Timetable import', 'PostGIS storage'],
      },
      {
        label: 'Serve',
        summary: 'The API matches live vehicles to timetable trips and works out each delay.',
        items: ['Stop panel', 'Line focus', 'Vehicle delay'],
      },
      {
        label: 'Predict',
        summary: 'Recorded arrivals become training rows. A gradient-boosted model predicts the delay at each stop and explains the main factors.',
        items: ['Arrival events', 'LightGBM model', 'Per-stop explanation'],
      },
    ],
  },
  {
    name: 'clip_to_text',
    category: 'Applied AI system',
    headline:
      'A local transcription workflow with queued jobs, live progress, caching, and export-ready output.',
    context:
      'A practical transcription tool that treats speech-to-text as a repeatable workflow instead of a single model call.',
    summary:
      'Built around FastAPI, FFmpeg, and Faster-Whisper, clip_to_text treats transcription as a product workflow rather than a one-shot script. It tracks jobs in real time, stores history in SQLite, caches work, and supports optional SRT export for practical downstream use.',
    challenge:
      'The main challenge was orchestration: upload handling, preprocessing, model execution, progress reporting, and output persistence all needed to feel reliable from a user perspective.',
    outcome:
      'It ends up feeling like a small AI product, not an experiment: queued work, persisted history, observable progress, and outputs that are immediately useful downstream.',
    details: [
      'FastAPI orchestration around transcription jobs instead of a single synchronous request.',
      'Live job progress, persisted history, and caching for repeated work.',
      'Export path designed for usable outputs, not just a raw transcript dump.',
    ],
    technologies: [
      'FastAPI',
      'Faster-Whisper',
      'FFmpeg',
      'SQLite',
      'Job Progress',
      'Caching',
      'SRT Export',
    ],
    stageLabel: 'Transcription pipeline',
    status: 'Private repo / updated 2026',
    year: '2026',
    theme: 'signal',
    metrics: [
      { label: 'Model layer', value: 'Faster-Whisper' },
      { label: 'Runtime flow', value: 'Jobs, progress, persistence' },
      { label: 'Delivery', value: 'Local web app + export support' },
    ],
    artifactTitle: 'Transcription workflow',
    artifactSummary:
      'The interesting work sits in the queue and runtime lifecycle around the model, not just in speech recognition itself.',
    artifactLanes: [
      {
        label: 'Ingest',
        summary: 'Media is normalized into a predictable processing path.',
        items: ['Upload input', 'FFmpeg prep', 'Job creation'],
      },
      {
        label: 'Runtime',
        summary: 'Transcription is tracked as work with observable progress.',
        items: ['Whisper job', 'Live progress', 'Caching'],
      },
      {
        label: 'Output',
        summary: 'Results are persisted and shaped for practical reuse.',
        items: ['SQLite history', 'SRT export', 'Readable transcript'],
      },
    ],
  },
]

export const projectRail: ProjectRailItem[] = [
  {
    name: 'pgqueue',
    description:
      'A job queue on PostgreSQL: SKIP LOCKED claiming, leases, retries, cron and an admin dashboard.',
    href: 'https://github.com/MaciejZiel/pgqueue',
  },
  {
    name: 'Gravity Studio',
    description:
      'An interactive Solar System viewer: a Pygame desktop app and a Three.js browser version with JPL orbital elements.',
    href: 'https://github.com/MaciejZiel/gravity_studio',
    liveDemoUrl: 'https://gravity.maciejzielinski.dev',
  },
  {
    name: 'Hydrogen orbitals',
    description:
      'Hydrogen orbitals as a million points sampled from |ψ|², with superpositions that evolve in time; WebGL2 in the browser, PySide6 on the desktop.',
    href: 'https://github.com/MaciejZiel/quantum_orbital_visualizer',
    liveDemoUrl: 'https://quantum.maciejzielinski.dev',
  },
  {
    name: 'Kto tu śpiewa?',
    description: 'An Android app that names Polish birds from their song, offline, with an atlas of the species you have heard.',
    href: 'https://ktotuspiewa.maciejzielinski.dev',
  },
  {
    name: 'plan-bot',
    description: 'A Discord and Telegram bot that answers timetable questions from an ICS feed.',
    href: 'https://github.com/MaciejZiel/plan-bot',
  },
]

// Pull requests merged into other people's projects. Star counts come from github-stars.json,
// which a weekly workflow (.github/workflows/update-stars.yml) refreshes.
export const openSourceContributions: OpenSourceContribution[] = [
  {
    project: 'pytest',
    repository: 'pytest-dev/pytest',
    title: 'Make Pytester.syspathinsert() affect subprocesses',
    url: 'https://github.com/pytest-dev/pytest/pull/15164',
    merged: '2026-12-20',
  },
  {
    project: 'Apache Superset',
    repository: 'apache/superset',
    title: 'Select the columns that list properties read in five list APIs (chart list: 133 to 55 queries)',
    url: 'https://github.com/apache/superset/pull/47365',
    merged: '2026-12-21',
  },
  {
    project: 'ArchiveBox',
    repository: 'ArchiveBox/ArchiveBox',
    title: 'Load crawl stop reason inputs once for the crawl admin list',
    url: 'https://github.com/ArchiveBox/ArchiveBox/pull/2017',
    merged: '2026-12-11',
  },
  {
    project: 'django-debug-toolbar',
    repository: 'django-commons/django-debug-toolbar',
    title: 'Read only the History panel data when refreshing the history',
    url: 'https://github.com/django-commons/django-debug-toolbar/pull/2550',
    merged: '2026-12-13',
  },
  {
    project: 'django-silk',
    repository: 'django-commons/django-silk',
    title: 'Load the response and SQL time with the requests list page',
    url: 'https://github.com/django-commons/django-silk/pull/947',
    merged: '2026-12-30',
  },
  {
    project: 'Flask-Admin',
    repository: 'pallets-eco/flask-admin',
    title: 'Query relation choices once per page in the editable list view (13 to 4 queries)',
    url: 'https://github.com/pallets-eco/flask-admin/pull/3029',
    merged: '2027-01-02',
  },
  {
    project: 'DjangoBlog',
    repository: 'liangliangyy/DjangoBlog',
    title: 'Fix N+1 queries in the category navigation menu',
    url: 'https://github.com/liangliangyy/DjangoBlog/pull/1039',
    merged: '2026-12-16',
  },
  {
    project: 'Toga (BeeWare)',
    repository: 'beeware/toga',
    title: 'Report altitude and accuracy of locations as a GeoPosition',
    url: 'https://github.com/beeware/toga/pull/4961',
    merged: '2026-12-14',
  },
  {
    project: 'SQLAdmin',
    repository: 'smithyhq/sqladmin',
    title: 'Eager-load relationships on dotted list columns',
    url: 'https://github.com/smithyhq/sqladmin/pull/1173',
    merged: '2026-12-05',
  },
  {
    project: 'SQLAdmin',
    repository: 'smithyhq/sqladmin',
    title: 'Run arbitrary queries in a worker thread for sync sessions',
    url: 'https://github.com/smithyhq/sqladmin/pull/1182',
    merged: '2026-12-14',
  },
  {
    project: 'SQLAdmin',
    repository: 'smithyhq/sqladmin',
    title: 'Load form relations before on_model_change for sync sessions',
    url: 'https://github.com/smithyhq/sqladmin/pull/1183',
    merged: '2026-12-14',
  },
  {
    project: 'pretix',
    repository: 'pretix/pretix',
    title: 'Avoid one event query per row in organizer-level order and invoice lists',
    url: 'https://github.com/pretix/pretix/pull/6856',
    merged: '2026-12-18',
  },
  {
    project: 'Galaxy',
    repository: 'galaxyproject/galaxy',
    title: 'Load dataset relationships with the history export query',
    url: 'https://github.com/galaxyproject/galaxy/pull/25378',
    merged: '2026-12-16',
  },
  {
    project: 'Spirit',
    repository: 'nitely/Spirit',
    title: 'Load topic categories with the topic lists',
    url: 'https://github.com/nitely/Spirit/pull/355',
    merged: '2026-12-17',
  },
  {
    project: 'django-comments-xtd',
    repository: 'danirus/django-comments-xtd',
    title: 'Avoid per-comment queries in the comment list API',
    url: 'https://github.com/danirus/django-comments-xtd/pull/600',
    merged: '2026-12-11',
  },
  {
    project: 'ephios',
    repository: 'ephios-dev/ephios',
    title: 'Load users, content types and objects in bulk in the log view',
    url: 'https://github.com/ephios-dev/ephios/pull/1998',
    merged: '2026-12-14',
  },
  {
    project: 'django-guardian',
    repository: 'django-guardian/django-guardian',
    title: 'Look up orphan object permissions per content type, not per permission',
    url: 'https://github.com/django-guardian/django-guardian/pull/1080',
    merged: '2026-12-21',
  },
  {
    project: 'doccano',
    repository: 'doccano/doccano',
    title: 'Avoid per-example queries in the example list API',
    url: 'https://github.com/doccano/doccano/pull/2513',
    merged: '2026-12-22',
  },
  {
    project: 'django-import-export',
    repository: 'django-import-export/django-import-export',
    title: 'Export prefetched querysets with iterator(chunk_size)',
    url: 'https://github.com/django-import-export/django-import-export/pull/2255',
    merged: '2026-12-21',
  },
  {
    project: 'pretix',
    repository: 'pretix/pretix',
    title: 'Check-in list: avoid loading the event once per row',
    url: 'https://github.com/pretix/pretix/pull/6915',
    merged: '2026-12-23',
  },
  {
    project: 'FlaskBB',
    repository: 'flaskbb/flaskbb',
    title: 'Avoid per-row queries on the profile topic and post lists',
    url: 'https://github.com/flaskbb/flaskbb/pull/770',
    merged: '2026-12-21',
  },
  {
    project: 'django-organizations',
    repository: 'bennylope/django-organizations',
    title: 'Load users with the organization_users tag query',
    url: 'https://github.com/bennylope/django-organizations/pull/323',
    merged: '2026-12-22',
  },
  {
    project: 'django-oscar',
    repository: 'django-oscar/django-oscar',
    title: 'Avoid per-row queries in two dashboard list views',
    url: 'https://github.com/django-oscar/django-oscar/pull/4660',
    merged: '2026-12-24',
  },
  {
    project: 'OpenCVE',
    repository: 'opencve/opencve',
    title: 'Load the organizations of a user with one query',
    url: 'https://github.com/opencve/opencve/pull/856',
    merged: '2026-12-28',
  },
  {
    project: 'Pygments',
    repository: 'pygments/pygments',
    title: 'Add a lexer for Redis commands and redis-cli sessions',
    url: 'https://github.com/pygments/pygments/pull/3569',
    merged: '2026-12-26',
  },
]

export const selfHostedDemos: SelfHostedDemos = {
  label: 'Self-hosted demos',
  statusLabel: 'System status',
  statusUrl: 'https://status.maciejzielinski.dev',
}

// One accent per project, so no two projects share a colour whatever their motion theme.
const projectAccents: Record<string, string> = {
  'pytest-queryguard': '#f2d76b',
  Contrail: '#f07887',
  Reroute: '#82b1ff',
  Undercut: '#c8f958',
  clip_to_text: '#ffb86c',
}

export const projectAccent = (name: string) => projectAccents[name]

export const projectAnchorId = (name: string) =>
  `project-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`

const projectDisplayNames: Record<string, string> = {
  'pytest-queryguard': 'PYTEST-QUERYGUARD',
  Contrail: 'CONTRAIL',
  Reroute: 'REROUTE',
  Undercut: 'UNDERCUT',
  clip_to_text: 'CLIP TO TEXT',
  'plan-bot': 'PLAN-BOT',
  pgqueue: 'PGQUEUE',
}

export const projectDisplayName = (name: string) =>
  projectDisplayNames[name] ?? name.replaceAll('_', ' ').toLocaleUpperCase('en-US')

export const projectHighlights = [
  {
    name: 'pytest-queryguard',
    description: 'A pytest plugin on PyPI that turns N+1 queries into failing tests, for SQLAlchemy and Django.',
    anchorId: projectAnchorId('pytest-queryguard'),
  },
  {
    name: 'Undercut',
    description: 'A Formula 1 stats and analysis site with race replay, a prediction game and an event-driven Django backend.',
    anchorId: projectAnchorId('Undercut'),
  },
  {
    name: 'Contrail',
    description: 'A live flight tracker on WebGL with a photo, the full track and the route ahead for every aircraft.',
    anchorId: projectAnchorId('Contrail'),
  },
  {
    name: 'Reroute',
    description: 'Live Warsaw trams and buses with delays, and a model that predicts arrival delays.',
    anchorId: projectAnchorId('Reroute'),
  },
  {
    name: 'clip_to_text',
    description: 'An audio-to-transcript workflow with live job progress and practical exports.',
    anchorId: projectAnchorId('clip_to_text'),
  },
] as const

export const skillLanes: SkillLane[] = [
  {
    label: 'Backend systems',
    summary: 'Frameworks, APIs, data flow, and the operational layer around them.',
    items: [
      'Python',
      'FastAPI',
      'Django',
      'Django REST Framework',
      'REST API design',
      'SQL',
      'Authentication',
      'OpenAPI / Swagger',
      'Background processing',
    ],
  },
  {
    label: 'Applied AI',
    summary: 'LLM and CV work where system design matters as much as the model.',
    items: [
      'LLM integration',
      'OpenAI',
      'Qwen',
      'RAG',
      'FAISS',
      'Semantic search',
      'Prompt engineering',
      'Faster-Whisper',
      'YOLOv8',
    ],
  },
  {
    label: 'Tooling and delivery',
    summary: 'What I use to keep projects maintainable, testable, and ready to ship.',
    items: [
      'Docker',
      'Git',
      'CI/CD',
      'Linux',
      'Testing',
      'Alembic',
      'PostgreSQL',
      'FFmpeg',
      'OpenCV',
    ],
  },
]

export const contactMethods: ContactMethod[] = [
  {
    label: 'Email',
    value: 'zielinski.macio@gmail.com',
    href: 'mailto:zielinski.macio@gmail.com',
    icon: 'mail',
  },
  {
    label: 'GitHub',
    value: 'github.com/MaciejZiel',
    href: githubProfileUrl,
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/maciej-zielinski-28669b3a4',
    href: linkedInUrl,
    icon: 'linkedin',
  },
]
