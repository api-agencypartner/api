// All page copy and content lives here so it can be edited without touching layout code.

export const img = (p: string) => `img/${p}`;

export const CONTACT = {
  phone: '(877) 682-2012',
  phoneHref: 'tel:+18776822012',
  email: 'sales@agencypartner.com',
  clutch: 'https://clutch.co/profile/agency-partner-interactive',
  behance: 'https://www.behance.net/agencypartnertx',
  caseStudies: 'https://agencypartner.com/case-study/',
};

export const HERO = {
  kicker: ['Software built to ship.', 'Engineered to scale.'],
  title: ['Custom Software', 'Development'],
  tagline: ['Building AI-Native', 'Digital Experiences'],
  microcopy: 'Free 30-min call · NDA on request · Senior team from day one',
  images: Array.from({ length: 11 }, (_, i) => img(`hero-${i + 1}.webp`)),
  badges: [
    { src: img('hb-1.png'), alt: 'Clutch Top Software Developers, Enterprise, United States' },
    { src: img('hb-2.png'), alt: 'Clutch 1000, 2026' },
    { src: img('hb-3.png'), alt: 'Clutch Top Software Developers, United States 2026' },
  ],
  clients: [
    'Goodwill Industries of Dallas', 'Warrior Logistics', 'Edwards', 'Access Professional Systems', 'Lilli Health',
    'NewSchool of Architecture & Design', 'RevdUp', 'Museum of Illusions Dallas', 'Evergreen Certifications', 'Anaconda',
  ].map((name, i) => ({ name, src: img(`client-${i + 1}.png`) })),
};

export type Solution = {
  id: string; title: string; sub: string; body: string; chips: string[]; illus: string;
};

export const SOLUTIONS: Solution[] = [
  {
    id: 'saas', illus: 'saas', title: 'SaaS Product Development',
    sub: 'Multi-tenant platforms with billing, built to scale.',
    body: 'We take SaaS products from validated idea to paying customers: multi-tenant architecture, subscription billing, roles and analytics, on a stack your next engineering hire will recognise. Launch a focused MVP in around 12 weeks, then grow it without a rewrite.',
    chips: ['MVP development', 'Multi-tenant architecture', 'Subscription billing', 'Admin dashboards', 'Usage analytics', 'Product discovery'],
  },
  {
    id: 'web', illus: 'web', title: 'Web Apps & Portals',
    sub: 'Customer portals, dashboards and internal tools.',
    body: 'Replace spreadsheets and email chains with a secure web app your team and customers actually enjoy using. We design and build portals, dashboards and workflow tools with SSO, permissions and integrations into the systems you already run.',
    chips: ['Customer portals', 'Internal tools', 'Workflow automation', 'SSO & permissions', 'Reporting dashboards', 'Progressive web apps'],
  },
  {
    id: 'mobile', illus: 'mobile', title: 'Mobile App Development',
    sub: 'Native and cross-platform apps for iOS and Android.',
    body: 'Native iOS and Android, or one cross-platform codebase, chosen for your budget and roadmap rather than our habits. Offline support, push notifications, in-app payments and App Store and Google Play release are handled end to end.',
    chips: ['iOS (Swift)', 'Android (Kotlin)', 'React Native', 'Flutter', 'App Store launch', 'Push & in-app payments'],
  },
  {
    id: 'ai', illus: 'ai', title: 'AI & LLM Integration',
    sub: 'Copilots, RAG search and agents on your own data.',
    body: 'Put AI to work on the data you already own: assistants, retrieval search, document processing and agents that take action inside your tools. Guardrails, evaluation and cost controls are designed in from day one, not patched in after a demo.',
    chips: ['RAG & semantic search', 'AI copilots', 'Agent workflows', 'Document automation', 'Model evaluation', 'Private deployments'],
  },
  {
    id: 'enterprise', illus: 'enterprise', title: 'Enterprise Software',
    sub: 'ERP, CRM and operations tools shaped to your process.',
    body: 'Off-the-shelf software makes you change how you work. We build ERP, CRM, approval and inventory systems around your process instead, with audit trails, granular roles and the reporting leadership keeps asking for.',
    chips: ['ERP & CRM', 'Approval workflows', 'Inventory & logistics', 'Audit trails', 'Role-based access', 'BI reporting'],
  },
  {
    id: 'api', illus: 'api', title: 'APIs & Modernization',
    sub: 'Connect systems and modernise legacy code safely.',
    body: 'Legacy systems slow every release. We map what you have, wrap it in clean, documented APIs and move it to the cloud step by step, so the business keeps running while the platform underneath gets faster and safer.',
    chips: ['API design & integration', 'Legacy modernisation', 'Cloud migration', 'Microservices', 'Data migration', 'Third-party integrations'],
  },
];

export const ABOUT = {
  lead: 'We build intuitive, engaging software experiences',
  rest: [
    { t: ' that blend ', a: false },
    { t: 'technology', a: true }, { t: ', ', a: false },
    { t: 'innovation', a: true }, { t: ' and ', a: false },
    { t: 'strategy', a: true }, { t: ' to help businesses grow.', a: false },
  ],
  stats: [
    { value: 100, suffix: '%', label: 'Client satisfaction', icon: 'smile', note: 'Measured on every project close-out' },
    { value: 1800, suffix: '+', label: 'Projects delivered', icon: 'rocket', note: 'Web, mobile, SaaS and enterprise' },
    { value: 16, suffix: '+', label: 'Years in business', icon: 'calendar', note: 'Building software since 2010' },
    { value: 4.9, suffix: '/5', label: 'Rating on Clutch', icon: 'star', note: 'From 95 verified client reviews', dec: 1 },
  ],
  stripe: ['User experience', 'Strategy', 'Front end', 'Back end', 'Architecture', 'Deployment', 'Quality assurance', 'Development'],
};

export type Project = {
  n: string; name: string; tag: string; desc: string; img: string; href: string;
  stats: { v: string; l: string }[]; verified: boolean;
};

export const PROJECTS: Project[] = [
  {
    n: '01', name: 'Lilli Health', tag: 'iOS & Android app · Branding', img: img('case-1.webp'),
    desc: 'A nutrition app that helps people eat for mind and body, designed, built and launched on both app stores.',
    href: 'https://www.behance.net/gallery/222510657/Lilli-Health-Mobile-Application-UIUX', verified: true,
    stats: [{ v: '345%', l: 'Traffic surge' }, { v: '120%', l: 'Rise in app signups' }],
  },
  {
    n: '02', name: 'Holistic Health', tag: 'Web platform · UX/UI', img: img('case-2.webp'),
    desc: 'A searchable library of verified remedies, supplements and food sources, organised by symptom and evidence level.',
    href: 'https://agencypartner.com/case-study/', verified: false,
    stats: [{ v: '90%', l: 'Improved operational efficiency' }, { v: '89%', l: 'Higher user engagement' }],
  },
  {
    n: '03', name: 'New Life Campus', tag: 'Student & admin portals', img: img('case-3.webp'),
    desc: 'Student and admin portals that digitised university move-in: onboarding, shipments, deadlines and reporting in one place.',
    href: 'https://agencypartner.com/case-studies/new-life-campus/', verified: false,
    stats: [{ v: '80%', l: 'Faster operations management' }, { v: '90%', l: 'Improved platform scalability' }],
  },
  {
    n: '04', name: 'Swift Unity', tag: 'Operations dashboard · Web app', img: img('case-4.webp'),
    desc: 'A multi-vendor e-commerce platform for managing businesses, orders, leads and payouts, with live earnings reporting.',
    href: 'https://www.behance.net/gallery/222511141/Swift-Unity-Web-Application-UIUX', verified: false,
    stats: [{ v: '90%', l: 'Improved operational efficiency' }, { v: '89%', l: 'Higher user engagement' }],
  },
  {
    n: '05', name: 'ISC', tag: 'Trading admin platform · Web app', img: img('case-5.webp'),
    desc: 'An admin platform for firms, traders and trade requests, with approval flows and live activity tracking.',
    href: 'https://agencypartner.com/case-study/', verified: false,
    stats: [{ v: '90%', l: 'Improved operational efficiency' }, { v: '89%', l: 'Higher user engagement' }],
  },
];

export const REVIEWS = [
  {
    logo: img('rv-lilli.webp'), brand: 'Lilli Health',
    quote: [
      { t: 'Overall, they took the time to understand what we were trying to build and how to ensure a ' },
      { t: 'great customer experience.', a: true },
    ],
    stat: '36', statL: 'Reduction in cognitive friction', name: 'Ali Chappell', role: 'Founder & CEO, Lilli Health',
    avatar: img('av-ali.webp'), href: 'https://agencypartner.com/case-studies/lilli-health-insara/',
  },
  {
    logo: img('rv-seoniic.webp'), brand: 'SEONIIC',
    quote: [
      { t: 'They designed a whole new application for us and are making it so we can have people ' },
      { t: 'buy our service through it.', a: true },
    ],
    stat: '100', statL: 'Centralised SEO workflow', name: 'Kassidy Willich', role: 'Executive Assistant to the CEO',
    avatar: img('av-kassidy.webp'), href: 'https://agencypartner.com/case-studies/seoniic/',
  },
  {
    logo: img('rv-acu.webp'), brand: 'Acu-Vibes',
    quote: [
      { t: 'We had a smooth and highly ' }, { t: 'professional experience', a: true }, { t: ' throughout the ' },
      { t: 'design process.', a: true }, { t: ' Communication was clear and consistent, and all ' },
      { t: 'deliverables', a: true }, { t: ' were provided ' }, { t: 'on time', a: true }, { t: ' as promised.' },
    ],
    stat: '100', statL: 'Cross-platform launch', name: 'Ryan Blankenship', role: 'Director of Business Development',
    avatar: img('av-ryan.webp'), href: 'https://agencypartner.com/case-studies/acu-vibes/',
  },
];

export const INDUSTRIES = [
  { n: 1, name: 'Healthcare', img: img('ind-healthcare.webp'), tags: ['Patient portals', 'Telehealth', 'EHR integrations', 'HIPAA-aware'],
    line: 'Patient portals, telehealth and care-team tools that protect data and respect clinicians’ time.' },
  { n: 2, name: 'EdTech', img: img('ind-edtech.webp'), tags: ['LMS', 'Student portals', 'Simulations', 'Mobile learning'],
    line: 'Learning platforms, simulations and student portals that keep learners moving forward.' },
  { n: 3, name: 'Professional Services', img: img('ind-pro.webp'), tags: ['Client portals', 'CRM', 'Automation', 'Web design'],
    line: 'Client portals, CRMs and automations that give advisers more billable hours back.' },
  { n: 4, name: 'AI & SaaS', img: img('ind-ai-saas.webp'), tags: ['MVPs', 'Billing', 'AI copilots', 'Analytics'],
    line: 'Subscription products and AI features taken from first prototype to paying customers.' },
  { n: 5, name: 'E-Commerce', img: img('ind-ecommerce.webp'), tags: ['Headless commerce', 'Shopify', 'Marketplaces', 'Order management'],
    line: 'Storefronts, marketplaces and order systems built to convert and to survive peak season.' },
  { n: 6, name: 'NGO / NPO', img: img('ind-ngo.webp'), tags: ['Donation flows', 'Volunteer portals', 'WordPress', 'Accessibility'],
    line: 'Donation, volunteer and programme platforms that stretch every dollar of your budget.' },
];

export type Tech = { name: string; si?: string; color?: string; icon?: string };
export type TechTab = { id: string; title: string; icon: string; groups: { title: string; items: Tech[] }[] };

export const TECH: TechTab[] = [
  { id: 'web', title: 'Web Platforms', icon: 'globe', groups: [
    { title: 'Frontend', items: [
      { name: 'React', si: 'siReact' }, { name: 'REST API', icon: 'api' }, { name: 'Next.js', si: 'siNextdotjs' }, { name: 'Angular', si: 'siAngular', color: '#DD0031' },
      { name: 'Vue', si: 'siVuedotjs' }, { name: 'TypeScript', si: 'siTypescript' }, { name: 'HTML5', si: 'siHtml5' }, { name: 'CSS', si: 'siCss' },
      { name: 'JavaScript', si: 'siJavascript' }, { name: 'GraphQL', si: 'siGraphql' }, { name: 'Apollo', si: 'siApollographql' }, { name: 'Material UI', si: 'siMui' },
    ] },
    { title: 'Backend', items: [
      { name: 'Node.js', si: 'siNodedotjs' }, { name: 'Python', si: 'siPython' }, { name: 'PHP', si: 'siPhp' }, { name: 'Java', si: 'siOpenjdk' },
      { name: 'Scala', si: 'siScala' }, { name: 'Spring', si: 'siSpring' }, { name: '.NET', si: 'siDotnet' }, { name: 'Laravel', si: 'siLaravel' },
    ] },
    { title: 'CMS', items: [
      { name: 'WordPress', si: 'siWordpress' }, { name: 'Magento', icon: 'cart', color: '#EE672F' }, { name: 'Shopify', si: 'siShopify' }, { name: 'Contentful', si: 'siContentful' },
      { name: 'Squarespace', si: 'siSquarespace' }, { name: 'Webflow', si: 'siWebflow' }, { name: 'Strapi', si: 'siStrapi' },
    ] },
  ] },
  { id: 'cross', title: 'Cross Platforms', icon: 'devices', groups: [
    { title: 'Frameworks', items: [{ name: 'React Native', si: 'siReact' }, { name: 'Flutter', si: 'siFlutter' }, { name: 'Expo', si: 'siExpo' }, { name: 'Ionic', si: 'siIonic' }, { name: 'Capacitor', si: 'siCapacitor' }] },
    { title: 'Desktop & shared code', items: [{ name: 'Electron', si: 'siElectron' }, { name: 'Kotlin Multiplatform', si: 'siKotlin' }, { name: '.NET MAUI', si: 'siDotnet' }, { name: 'Dart', si: 'siDart' }] },
  ] },
  { id: 'mobile', title: 'Mobile Apps', icon: 'smartphone', groups: [
    { title: 'iOS', items: [{ name: 'Swift', si: 'siSwift' }, { name: 'SwiftUI', si: 'siSwift' }, { name: 'Xcode', si: 'siXcode' }, { name: 'Apple Pay', si: 'siApple' }] },
    { title: 'Android', items: [{ name: 'Kotlin', si: 'siKotlin' }, { name: 'Jetpack Compose', si: 'siJetpackcompose' }, { name: 'Android Studio', si: 'siAndroidstudio' }, { name: 'Java', si: 'siOpenjdk' }] },
    { title: 'Services', items: [{ name: 'Firebase', si: 'siFirebase' }, { name: 'Push notifications', icon: 'bell' }, { name: 'In-app payments', icon: 'card' }, { name: 'Offline sync', icon: 'refresh' }] },
  ] },
  { id: 'db', title: 'Database', icon: 'database', groups: [
    { title: 'Relational', items: [{ name: 'PostgreSQL', si: 'siPostgresql' }, { name: 'MySQL', si: 'siMysql' }, { name: 'SQL Server', icon: 'database', color: '#CC2927' }, { name: 'SQLite', si: 'siSqlite' }] },
    { title: 'NoSQL & search', items: [{ name: 'MongoDB', si: 'siMongodb' }, { name: 'Redis', si: 'siRedis' }, { name: 'DynamoDB', icon: 'database', color: '#4053D6' }, { name: 'Elasticsearch', si: 'siElasticsearch' }] },
    { title: 'Platforms & ORM', items: [{ name: 'Supabase', si: 'siSupabase' }, { name: 'Firebase', si: 'siFirebase' }, { name: 'Prisma', si: 'siPrisma' }] },
  ] },
  { id: 'cloud', title: 'Cloud & DevOps', icon: 'cloud', groups: [
    { title: 'Cloud', items: [{ name: 'AWS', icon: 'cloud', color: '#FF9900' }, { name: 'Google Cloud', si: 'siGooglecloud' }, { name: 'Azure', icon: 'cloud', color: '#0078D4' }, { name: 'Vercel', si: 'siVercel' }, { name: 'Cloudflare', si: 'siCloudflare' }] },
    { title: 'DevOps', items: [{ name: 'Docker', si: 'siDocker' }, { name: 'Kubernetes', si: 'siKubernetes' }, { name: 'Terraform', si: 'siTerraform' }, { name: 'GitHub Actions', si: 'siGithubactions' }, { name: 'Jenkins', si: 'siJenkins' }, { name: 'Nginx', si: 'siNginx' }, { name: 'Linux', si: 'siLinux' }] },
  ] },
  { id: 'ai', title: 'AI', icon: 'brain', groups: [
    { title: 'Models & APIs', items: [{ name: 'OpenAI', icon: 'sparkles', color: '#10A37F' }, { name: 'Anthropic Claude', si: 'siAnthropic', color: '#D97757' }, { name: 'Google Gemini', si: 'siGooglegemini' }, { name: 'Hugging Face', si: 'siHuggingface' }, { name: 'Ollama', si: 'siOllama' }] },
    { title: 'Frameworks & ML', items: [{ name: 'LangChain', si: 'siLangchain' }, { name: 'PyTorch', si: 'siPytorch' }, { name: 'TensorFlow', si: 'siTensorflow' }, { name: 'scikit-learn', si: 'siScikitlearn' }, { name: 'Vector databases', icon: 'database', color: '#8565FC' }] },
  ] },
];

export const AWARDS = [
  { img: img('badge-seoblog.png'), t: 'Top Rated SEO Agency', r: 'Dallas, 2022' },
  { img: img('badge-manifest.png'), t: 'Most Reviewed App Development Company', r: 'Dallas' },
  { img: img('badge-clutch1000.png'), t: 'Clutch 1000', r: 'Global, 2026' },
  { img: img('badge-techtitans.png'), t: 'Fast Tech Award', r: 'Tech Titans, North Texas' },
  { img: img('badge-topdevelopers.png'), t: 'Top Web Development Company', r: 'Global, 2024' },
  { img: img('badge-goodfirms.png'), t: 'Top Software Development Company', r: 'USA, 2026' },
  { img: img('badge-designrush.png'), t: 'Best Digital Marketing Agency', r: 'DesignRush' },
  { img: img('badge-clutch_texas.png'), t: 'Top Software Developers', r: 'Texas, 2026' },
];

export const PARTNERS = [
  { img: img('badge-google.png'), t: 'Google Partner', r: 'Premier 2025' },
  { img: img('badge-meta.png'), t: 'Meta Business Partner', r: 'USA' },
  { img: img('badge-microsoft.png'), t: 'Microsoft Solutions Partner', r: 'Microsoft Cloud' },
  { img: img('badge-aws.png'), t: 'AWS Partner', r: 'Premier Tier Services' },
  { img: img('badge-gdpr.png'), t: 'GDPR', r: 'General Data Protection Regulation' },
  { img: img('badge-hipaa.png'), t: 'HIPAA', r: 'Health Insurance Portability and Accountability Act' },
  { img: img('badge-pci.png'), t: 'PCI-DSS', r: 'Payment Card Industry Data Security Standard' },
  { img: img('badge-wcag.png'), t: 'WCAG', r: 'Web Content Accessibility Guidelines' },
];

export const PROCESS = [
  { n: '01', when: 'Week 1–2', t: 'Discover', d: 'We map your users, goals and scope into a clear product plan.', out: 'Product spec & roadmap' },
  { n: '02', when: 'Week 2–4', t: 'Design', d: 'UX flows, UI and system architecture, validated before build.', out: 'Clickable prototype' },
  { n: '03', when: 'Week 4–12', t: 'Build', d: 'Front end, back end and integrations, shipped in sprints.', out: 'Working releases' },
  { n: '04', when: 'Every sprint', t: 'Test', d: 'Automated and manual QA for quality, security and speed.', out: 'QA & security report' },
  { n: '05', when: 'Week 12+', t: 'Launch & Scale', d: 'We deploy, monitor and keep improving as your users grow.', out: 'Live product & support' },
];

export const QUALITY = [
  { t: 'Functional testing', d: 'Every feature is checked against its acceptance criteria before a sprint is allowed to close.', icon: img('qe-functional.png') },
  { t: 'Integration testing', d: 'APIs, payments and third-party services are verified working together, not just on their own.', icon: img('qe-integration.png') },
  { t: 'Regression testing', d: 'Automated suites catch whatever new code breaks in old features, before your users find it.', icon: img('qe-regression.png') },
  { t: 'Accessibility and usability testing', d: 'WCAG checks plus real task flows, so every user can finish what they came to do.', icon: img('qe-accessibility.png') },
  { t: 'Performance testing', d: 'Load tests and Core Web Vitals budgets keep the product fast on launch day and after.', icon: img('qe-performance.png') },
  { t: 'Security checks', d: 'OWASP-based reviews, dependency scanning and access-control tests on every release.', icon: img('qe-security.png') },
  { t: 'Code review', d: 'Every pull request is read by a second senior engineer before it merges. No exceptions.', icon: img('qe-code.png') },
];

export const FAQS = [
  { q: 'How much does custom software development cost?',
    a: 'It depends on scope, platforms and integrations, so we don’t quote from a template. After a free 30-minute consultation we send a written estimate with a cost range, timeline and team before you commit to anything. Most clients start with a fixed-price discovery phase, so the build budget is based on a real plan rather than a guess.' },
  { q: 'How long does it take to build custom software?',
    a: 'A focused MVP typically reaches production in around 12 weeks: discovery in weeks 1–2, design in weeks 2–4 and build from week 4. Larger platforms ship in phases, so you get working software in front of users early instead of waiting for one big launch.' },
  { q: 'Who owns the source code and intellectual property?',
    a: 'You do. The code, designs and documentation are written for you and handed over in your own repositories. We are happy to sign an NDA before the first detailed conversation.' },
  { q: 'I only have an idea. Can you still help?',
    a: 'Yes, and that is often the best time to bring us in. Discovery turns an idea into user flows, a clickable prototype and a prioritised roadmap, so you can validate with users or investors before paying for a full build.' },
  { q: 'Can you work with our existing product or codebase?',
    a: 'Yes. We start with a code and architecture audit, fix the risks that matter first, and then add features or modernise step by step. No rewrite unless the numbers say it is cheaper than repair.' },
  { q: 'Do you build AI features into software?',
    a: 'Yes. We add AI assistants, retrieval search over your documents, automated document processing and agent workflows to new and existing products, with evaluation, guardrails and cost monitoring built in.' },
  { q: 'How will we communicate during the project?',
    a: 'You get a dedicated project manager, a shared board you can check any time, and a live demo every sprint. We work in your channels, whether that is Slack, Teams or email, and keep meetings short.' },
  { q: 'What happens after launch?',
    a: 'We monitor, fix and keep improving. Support and maintenance plans cover security updates, performance, hosting and new features, so the product keeps getting better as your users grow.' },
  { q: 'Why choose Agency Partner Interactive over a freelancer?',
    a: 'You get strategy, design, engineering and QA in one accountable team, with 16+ years of delivery behind it and a 4.9 rating from 95 reviews on Clutch. If someone is out, your project keeps moving.' },
];

export const BUDGETS = ['Under $10k', '$10k – $25k', '$25k – $50k', '$50k – $100k', '$100k+', 'Not sure yet'];
export const COMMS = ['Email', 'Phone call', 'Video call (Zoom / Google Meet)', 'WhatsApp', 'Microsoft Teams'];
export const SERVICES_SELECT = SOLUTIONS.map((s) => s.title).concat('Something else');
