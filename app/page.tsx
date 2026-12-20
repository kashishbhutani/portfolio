import Image from "next/image";
import { PortfolioMotion, ProjectExplorer } from "./portfolio-interactions";

const projects = [
  {
    number: "01",
    category: "E-commerce",
    company: "Articore Group · Redbubble & TeePublic",
    title: "Building the experience from discovery to checkout",
    summary:
      "Building and scaling applications across two global marketplaces connecting independent artists with customers through print-on-demand merchandise.",
    impact:
      "Contributing to design systems, checkout and payment workflows, product experimentation, performance, and production reliability, alongside technical design, mentoring, and hiring.",
    tags: ["Rails", "React", "TypeScript", "AWS", "Braintree", "Datadog"],
    href: "https://www.redbubble.com/",
    linkLabel: "Visit Redbubble",
    secondaryHref: "https://www.teepublic.com/",
    secondaryLabel: "Visit TeePublic",
    featured: true,
  },
  {
    number: "02",
    category: "SaaS",
    company: "Gartner Digital Markets",
    title: "Modernizing GetApp while keeping product delivery moving",
    summary:
      "Worked across a multi-year modernization of a high-traffic software discovery platform: Sinatra services moved toward Rails, Slim workflows evolved into Next.js, and search shifted from Solr to Elasticsearch.",
    impact:
      "Improved API performance, Core Web Vitals, scalability, and engineering efficiency through reusable modules, design patterns, monitoring, and full-stack performance work.",
    tags: ["Ruby", "Rails", "Next.js", "Kafka", "Elasticsearch", "AWS"],
    href: "https://www.getapp.com/",
    linkLabel: "Visit GetApp",
    featured: false,
  },
  {
    number: "03",
    category: "SaaS",
    company: "G2 · Software Advice",
    title: "Reworking delivery around Vercel and GraphQL",
    summary:
      "Supported post-acquisition infrastructure modernization by replacing Rails-backed dependencies with GraphQL-driven workflows and moving the product experience toward Vercel.",
    impact:
      "Delivered backend integrations, reusable UI, state management, monitoring, and performance improvements while using AI-assisted reviews and PR automation to strengthen engineering throughput.",
    tags: ["React", "Next.js", "TypeScript", "GraphQL", "Vercel", "Datadog"],
    href: "https://www.softwareadvice.com/",
    linkLabel: "Visit Software Advice",
    featured: false,
  },
  {
    number: "04",
    category: "SaaS",
    company: "MetaDesign · FINLEX",
    title: "Evolving a multi-service commercial insurance platform",
    summary:
      "Modernized services across Ruby, Node.js, and Go, including Sinatra-to-Rails migrations, API documentation, containerized development, and Kubernetes-based orchestration.",
    impact:
      "Built maintainable service boundaries and automated coverage with RSpec and Cucumber across a domain serving corporates, brokers, and insurers.",
    tags: ["Rails", "Node.js", "Go", "MongoDB", "Docker", "Kubernetes"],
    href: "https://finlex.de/",
    linkLabel: "Visit FINLEX",
    featured: false,
  },
  {
    number: "05",
    category: "Events",
    company: "MetaDesign · ShivYog",
    title: "Building a payments-enabled event platform from scratch",
    summary:
      "Built the second-generation portal in a two-person team, covering Rails architecture, event registration, client solutioning, automated tests, and production delivery.",
    impact:
      "Integrated Stripe and PayFast, added Redis-backed workflows, and managed Heroku deployment and autoscaling for a customer-facing platform.",
    tags: ["Rails", "PostgreSQL", "Redis", "Stripe", "PayFast", "Heroku"],
    href: "https://www.shivyogportal.com/",
    linkLabel: "Visit ShivYog Portal",
    featured: false,
  },
];

const experience = [
  {
    period: "Jul 2026 — Present",
    role: "Full Stack Engineer",
    company: "Articore Group (Redbubble & TeePublic)",
    copy:
      "Building across Redbubble and TeePublic: solution design, checkout and payments, design systems, conversion experiments, performance, and reliability. Contributing to code reviews, engineering mentorship, and technical hiring.",
  },
  {
    period: "Feb 2026 — May 2026",
    role: "Senior Software Engineer",
    company: "G2",
    copy:
      "Software Advice initiatives, GetApp's Vercel migration, GraphQL workflows, monitoring, reusable UI, and AI-assisted engineering productivity.",
  },
  {
    period: "Feb 2022 — Feb 2026",
    role: "Senior Software Engineer I",
    company: "Gartner Digital Markets",
    copy:
      "Full-stack product development and platform modernization spanning Rails, Next.js, Kafka, AWS, Elasticsearch, APIs, experimentation, and observability.",
  },
  {
    period: "Jun 2019 — Jan 2022",
    role: "Software Engineer",
    company: "MetaDesign Solutions",
    copy:
      "Application architecture, REST APIs, Rails and Angular products, cloud deployments, payments, automated testing, mentoring, and direct client delivery.",
  },
];

const skillGroups = [
  {
    label: "Backend & systems",
    skills: ["Ruby", "Rails", "Sinatra", "Node.js", "Express", "Go", "Distributed systems", "Microservices"],
  },
  {
    label: "Frontend & product",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Angular", "GraphQL", "Contentful", "LaunchDarkly"],
  },
  {
    label: "Data & messaging",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "Solr", "Kafka", "Background jobs"],
  },
  {
    label: "Cloud & quality",
    skills: ["AWS", "DigitalOcean", "GCP", "Docker", "Kubernetes", "Heroku", "RSpec", "Cucumber", "Jest", "Cypress", "Datadog", "New Relic", "PostHog"],
  },
  {
    label: "Commerce & experimentation",
    skills: ["Braintree", "Payment workflows", "A/B testing", "Amplitude", "Flipper", "Design systems"],
  },
  {
    label: "AI-assisted engineering",
    skills: ["Claude", "Codex", "ChatGPT", "GitHub Copilot", "OpenCode", "PR automation"],
  },
];

const recommendations = [
  {
    name: "Dragos Pop",
    initials: "DP",
    quote:
      "I worked with Kashish for several years on GetApp in GDM and he was a very reliable engineer who helped on everything from big projects to small bugs and quick fixes. Highly recommend him to any company!",
  },
  {
    name: "Hazel Watts",
    initials: "HW",
    quote:
      "Kashish is a dynamic and hungry engineer, ready and willing to take on any of the challenges he faces. Adopting new technologies, work flows and products is not an issue to Kashish, he takes on all of the challenges with gusto. His positive attitude and calm demeanour along with his strong collaboration and communication skills mean that he is a reliable member of any team.",
  },
  {
    name: "Vineet Sahu",
    initials: "VS",
    quote:
      "I had the pleasure of working with Kashish Bhutani at MetaDesign Solutions, and he is truly an outstanding professional. Kashish combines strong technical expertise with a creative mindset, consistently delivering high-quality results. He is a fantastic collaborator, always ready to offer support and share his insights with the team.",
  },
  {
    name: "Fernando Lima",
    initials: "FL",
    quote:
      "Working with Kashish was simply incredible, from his technical knowledge to sorting out any type of issue we had with our stack, he was the best mate! He has definitely proven experience working with Ruby, Sinatra, Cloud and a lot of other interesting skills. He’s a very consistent team player and always wanted to support other peers.",
  },
  {
    name: "Lucas Sugunoshita",
    initials: "LS",
    quote:
      "Kashish has demonstrated a highly inquisitive approach to his work, consistently seeking a thorough understanding of the context and objectives behind each task. He does this with a great deal of respect for others, showcasing professionalism and the qualities of an excellent team player.",
  },
  {
    name: "Charlene Moreno",
    initials: "CM",
    quote:
      "Kashish consistently impressed me with his technical expertise, problem-solving skills, and collaborative spirit. As a software engineer, Kashish brought innovative solutions and a deep understanding of the systems we worked on, always ensuring that the technical aspects aligned with our CRM objectives.",
  },
  {
    name: "Rahul Singh",
    initials: "RS",
    quote:
      "Kashish is an excellent resource, and a master at web programming has been a real gem to clients and contacts. He is a professional, helpful, and positive person. He makes sure all the deadlines meet and that also with the highest standards. He is a hardworking and dedicated person who will complete your project in a given time frame.",
  },
  {
    name: "Gursimranjit Singh",
    initials: "GS",
    quote:
      "We’ve joined our hands on several projects, and Kashish is one of the best people I had as a colleague. I highly recommend his expertise to any person who's looking for a Full Stack Developer. His ability to tackle any problem is remarkable and with a warm smile. Kashish would become an appreciated member of any team.",
  },
];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const cvHref = `${basePath}/Kashish_Bhutani_CV.pdf`;

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M10.5 4.5 16 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M8 5H5.8A1.8 1.8 0 0 0 4 6.8v7.4A1.8 1.8 0 0 0 5.8 16h7.4a1.8 1.8 0 0 0 1.8-1.8V12M11 4h5v5M9 11l7-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <PortfolioMotion />
      <section className="hero" id="top">
        <Image className="hero-art" src={`${basePath}/kashish-portrait-enhanced.png`} alt="Kashish Bhutani" fill priority sizes="(max-width: 760px) 270px, 48vw" />
        <div className="hero-grid" aria-hidden="true" />
        <nav className="nav shell" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Kashish Bhutani home">
            <span className="brand-mark">KB</span>
            <span className="brand-name">Kashish Bhutani</span>
          </a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#recommendations">Recommendations</a>
            <a className="nav-contact" href="#contact">Let&apos;s talk</a>
          </div>
        </nav>

        <div className="hero-content shell">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Full-stack developer / End-to-end product engineering</div>
            <p className="hero-statement">Full-stack engineer.<br />Product-minded builder.</p>
            <p className="hero-lede">
              I turn complex systems into dependable products, from responsive interfaces and backend services to cloud infrastructure and production delivery.
            </p>
            <h1>Kashish <span>Bhutani.</span></h1>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore selected work <ArrowIcon /></a>
              <a className="button button-ghost" href={cvHref} download>Download CV</a>
            </div>
            <div className="hero-socials" aria-label="Contact links">
              <a href="mailto:kashish.bhutani@yahoo.com">Email</a>
              <a href="https://www.linkedin.com/in/kashish-bhutani/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/kashishbhutani" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
          <a className="hero-current" href="#experience"><span>Currently building at</span><strong>Articore Group</strong><small>Redbubble &amp; TeePublic <ArrowIcon /></small></a>
          <span className="hero-coordinate">New Delhi, India / Since 2019</span>
        </div>
      </section>

      <section className="signal-strip" aria-label="Career snapshot">
        <div className="shell signal-grid">
          <div><strong>Since 2019</strong><span>Building production software</span></div>
          <div><strong>End-to-end delivery</strong><span>Interfaces, services, and cloud</span></div>
          <div><strong>SaaS + commerce</strong><span>Products across industries</span></div>
          <div><strong>New Delhi</strong><span>Based in India</span></div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="shell about-layout">
          <div><p className="kicker">01 / The person behind the code</p><h2>Good software<br />starts with<br /><em>good questions.</em></h2></div>
          <div className="about-copy">
            <p>I&apos;m Kashish, a full-stack engineer based in New Delhi. Since 2019, I&apos;ve worked on software discovery, commercial insurance, event registration, and global e-commerce platforms.</p>
            <p>Ruby on Rails and backend architecture are my core expertise. My full-stack work spans React, Next.js, Node.js, APIs, and cloud services including AWS and DigitalOcean, taking products from solution design through release and production monitoring.</p>
            <p>At Articore Group, I work across Redbubble and TeePublic. Before that, I helped modernize GetApp and build Software Advice at Gartner Digital Markets and G2. My work also includes mentoring engineers, collaborating directly with clients, and using AI tools with engineering judgment.</p>
          </div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="kicker">02 / Selected work</p>
              <h2>Built for the<br /><em>real world.</em></h2>
            </div>
            <p>Selected contributions across global e-commerce, software discovery, insurance, and event registration.</p>
          </div>

          <ProjectExplorer categories={projects.map((project) => project.category)}>
            {projects.map((project) => (
              <article className={`project-card${project.featured ? " project-featured" : ""}`} key={project.number}>
                <a className={`project-visual project-visual-${project.number}`} href={project.href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.company}`}>
                  <span className="project-visual-top"><span>{project.category}</span><span>{project.number} / 05</span></span>
                  <strong>{project.number === "01" ? <>Redbubble<span>&amp; TeePublic</span></> : project.number === "02" ? "GetApp" : project.number === "03" ? <>Software<span>Advice.</span></> : project.number === "04" ? "FINLEX" : "ShivYog"}</strong>
                  <span className="project-visual-bottom"><span>{new URL(project.href).hostname.replace("www.", "")}</span><ExternalIcon /></span>
                </a>
                <div className="project-body">
                <div className="project-meta"><span>{project.number}</span><span>{project.company}</span></div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <details className="project-details"><summary>Contributions</summary><p>{project.impact}</p></details>
                <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
                  {project.linkLabel} <ExternalIcon />
                </a>
                {project.secondaryHref && <a className="text-link secondary-project-link" href={project.secondaryHref} target="_blank" rel="noreferrer">{project.secondaryLabel} <ExternalIcon /></a>}
                </div>
              </article>
            ))}
          </ProjectExplorer>

          <div className="more-work">
            <p>Also shipped</p>
            <div>
              <span>MyLivingWishes</span>
              <span>ShivYog offline-video extension</span>
              <span>ToucanBox</span>
              <span>Payment & integration platforms</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="shell experience-layout">
          <div className="section-sticky">
            <p className="kicker">03 / Experience</p>
            <h2>A few stops.<br /><em>A lot built.</em></h2>
            <p>Building production software since 2019, with growing ownership across architecture, delivery, mentoring, and platform modernization.</p>
            <a className="text-link" href={cvHref} download>Full experience in CV <ArrowIcon /></a>
          </div>
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-index">0{index + 1}</div>
                <div>
                  <p className="timeline-period">{item.period}</p>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.company}</p>
                  <p className="timeline-copy">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="shell">
          <div className="section-heading skills-heading">
            <div>
              <p className="kicker">04 / The toolkit</p>
              <h2>Ruby at heart.<br /><em>Full-stack by craft.</em></h2>
            </div>
            <p>Ruby on Rails is my core expertise, complemented by hands-on experience across frontend development, backend services, and cloud infrastructure.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.label}>
                <span className="skill-number">0{index + 1}</span>
                <h3>{group.label}</h3>
                <div>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>

          <div className="principles-grid">
            <div className="principles-copy">
              <p className="kicker">How I work</p>
              <h2>Pragmatic engineering, clear ownership.</h2>
            </div>
            <div className="principles-list">
              <div><span>01</span><p><strong>Modernize incrementally.</strong> Improve architecture without losing sight of product delivery.</p></div>
              <div><span>02</span><p><strong>Design for the next engineer.</strong> Prefer readable systems, useful tests, and observable behavior.</p></div>
              <div><span>03</span><p><strong>Use AI with judgment.</strong> Apply agentic workflows to reviews and delivery while keeping engineering accountability human.</p></div>
              <div><span>04</span><p><strong>Own the outcome.</strong> Move from requirements and trade-offs through implementation, release, and monitoring.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="credentials-section">
        <div className="shell credentials-grid">
          <div>
            <span className="credential-label">Education</span>
            <strong>B.Tech · Computer Science</strong>
            <p>Guru Gobind Singh Indraprastha University · 89.4%</p>
          </div>
          <div>
            <span className="credential-label">Certification</span>
            <strong>AWS Certified Cloud Practitioner</strong>
            <p>Amazon Web Services · 2020</p>
          </div>
          <div>
            <span className="credential-label">Achievement</span>
            <strong>GATE Qualified</strong>
            <p>Graduate Aptitude Test in Engineering · 2019</p>
          </div>
        </div>
      </section>

      <section className="section recommendations-section" id="recommendations">
        <div className="shell">
          <div className="section-heading recommendations-heading">
            <div>
              <p className="kicker">05 / LinkedIn recommendations</p>
              <h2>Good work.<br /><em>Better company.</em></h2>
            </div>
            <p>Selected endorsements from colleagues and collaborators across product engineering, platform modernization, and client delivery.</p>
          </div>

          <div className="recommendations-grid">
            {recommendations.map((recommendation, index) => (
              <figure className="recommendation-card" key={recommendation.name}>
                <div className="recommendation-top">
                  <span className="recommendation-number">0{index + 1}</span>
                  <span className="recommendation-source">LinkedIn</span>
                </div>
                <blockquote>“{recommendation.quote.split(/(?<=[.!?])\s+/)[0]}”</blockquote>
                <details className="recommendation-details">
                  <summary>Read full recommendation</summary>
                  <p>“{recommendation.quote}”</p>
                </details>
                <figcaption>
                  <span className="recommendation-avatar" aria-hidden="true">{recommendation.initials}</span>
                  <span>
                    <strong>{recommendation.name}</strong>
                    <small>Professional recommendation</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <a className="text-link recommendations-link" href="https://www.linkedin.com/in/kashish-bhutani/" target="_blank" rel="noreferrer">
            View profile on LinkedIn <ExternalIcon />
          </a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-grid" aria-hidden="true" />
        <div className="shell contact-inner">
          <p className="kicker">06 / Start a conversation</p>
          <h2>Good things<br />start with <em>hello.</em></h2>
          <p>I&apos;m always interested in thoughtful engineering conversations—especially around Rails, platform modernization, distributed systems, and product teams that care about craft.</p>
          <a className="contact-email" href="mailto:kashish.bhutani@yahoo.com">kashish.bhutani@yahoo.com <ArrowIcon /></a>
          <div className="contact-links">
            <a href="https://www.linkedin.com/in/kashish-bhutani/" target="_blank" rel="noreferrer">LinkedIn <ExternalIcon /></a>
            <a href="https://github.com/kashishbhutani" target="_blank" rel="noreferrer">GitHub <ExternalIcon /></a>
            <a href={cvHref} download>Download CV <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <footer>
        <div className="shell footer-inner">
          <span>© 2026 Kashish Bhutani</span>
          <span>Senior Full-Stack Engineer · New Delhi, India</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
