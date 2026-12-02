import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const profile = {
  name: 'Muhammad Hedia Abd-Elhamed',
  email: 'm7mdhedia3bd@gmail.com',
  github: 'https://github.com/Mr-Wolv',
  linkedin: 'https://www.linkedin.com/in/muhammad-bakr-21582b3ab/',
  merhouse: 'https://github.com/Mr-Wolv/MerHouseSuite_Bakr101_2026',
  merhouseLive: 'https://merhouse-354e7.web.app',
  merhouseApi: 'https://m7mdhbkr-merhouse-backend.hf.space',
  eventflow: 'https://github.com/Mr-Wolv/EventFlow_Bakr101_2026',
  queryforge: 'https://github.com/Mr-Wolv/QueryForge_Bakr101_2026',
  reconcile: 'https://github.com/Mr-Wolv/Reconcile_Bakr101_2026',
  ticketsmanage: 'https://github.com/Mr-Wolv/TicketsManage',
  chess: 'https://github.com/Mr-Wolv/Chess_Studio',
  skillsRepo: 'https://github.com/Mr-Wolv/Skill_Playground_Bakr101_2026',
  baseUrl: import.meta.env.BASE_URL
};

const resumeUrl = `${profile.baseUrl}cv.html`;
const resumePdfUrl = `${profile.baseUrl}cv.pdf`;

const skills = [
  ['Languages:', 'Java · Python · C++ · C# · JavaScript · SQL'],
  ['Backend:', 'Spring Framework (Spring Boot · Spring Security · Spring Data JPA · Spring MVC) · Hibernate · REST APIs · Microservices · JDBC · JWT'],
  ['Data:', 'PostgreSQL · Oracle SQL/PLSQL · MongoDB · Flyway'],
  ['Systems & Cloud:', 'Linux · Apache Kafka · Event-Driven Architecture · Kubernetes · AWS (SQS · Lambda · DynamoDB · S3 · IAM; LocalStack validated) · Terraform'],
  ['Testing & Delivery:', 'JUnit 5 · Mockito · Testcontainers · OpenAPI/Swagger · Postman · Docker · Git · GitHub Actions · Maven · Gradle · CI/CD'],
  ['Concepts:', 'OOP · SOLID · Design Patterns · Multithreading & Concurrency · Transactions · SDLC · Unit & Integration Testing · Agile/Scrum · Data Structures & Algorithms · Problem Solving'],
];
function Arrow() { return <span aria-hidden="true">↗</span>; }
function SectionLabel({ children }) { return <p className="eyebrow">{children}</p>; }

function App() {
  return (
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#top" aria-label="Home"><span>MH</span></a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <a className="nav-cta" href={resumeUrl}>CV <Arrow /></a>
          <a className="nav-cta" href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="status"><i /> Available for software engineering opportunities</div>
            <h1>Backend-focused engineer who likes to <em>understand the system</em> before building it.</h1>
            <p className="hero-lede">Junior Java Backend Developer focused on Java backend systems with Spring Boot and PostgreSQL, using Java 21 in MerHouse and Java 25 in EventFlow's Kafka services, QueryForge, and Reconcile.</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">Explore my work <Arrow /></a>
              <a className="button ghost" href={resumeUrl}>View CV <Arrow /></a>
              <a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            </div>
          </div>
          <aside className="hero-aside">
            <div className="code-card">
              <div className="code-top"><span></span><span></span><span></span><b>engineer.md</b></div>
              <pre>{`approach() {
  understand(requirements);
  identify(constraints);
  design(simple_solution);
  build_incrementally();
  validate(with_evidence);
  refine(from_feedback);
}`}</pre>
            </div>
            <div className="hero-facts">
              <div><strong>JAVA</strong><span>Primary backend stack</span></div>
              <div><strong>#1</strong><span>National CS ranking · 2026 cohort</span></div>
            </div>
          </aside>
        </section>

        <section id="work" className="section container">
          <SectionLabel>01 · Projects</SectionLabel>
          <div className="section-head"><h2>Projects with engineering behind them.</h2><p>I prefer projects where the interesting part is not just the framework, but the decisions around the system.</p></div>

          <article className="project-feature">
            <div className="project-number">01</div>
            <div className="project-body">
              <div className="project-title-row"><div><p className="project-kicker">FLAGSHIP PROJECT</p><h3>MerHouse</h3></div><span className="pill">B2B fulfillment</span></div>
              <ul className="project-bullets">
                <li>Built a role-aware B2B fulfillment platform for merchants, warehouse providers, and operators, covering inventory, inbound stock, orders, allocation, fulfillment, exceptions, shipments, notifications, and service accountability.</li>
                <li>Implemented tenant-aware Spring Boot REST APIs with Spring Security and PostgreSQL, including transactional outbox, inventory locking, partial allocation/backorders, shipment state transitions, and OpenAPI.</li>
                <li>Delivered React/TypeScript and Capacitor Android clients with automated tests. Packaged with Docker Compose and automated CI through GitHub Actions.</li>
              </ul>
              <div className="tag-row"><span>Java 21</span><span>Spring Boot</span><span>Spring Security</span><span>PostgreSQL</span><span>React</span><span>TypeScript</span><span>Capacitor</span><span>Docker</span><span>GitHub Actions</span></div>
              <div className="project-links"><a href={profile.merhouseLive} target="_blank" rel="noreferrer">Deployment target <Arrow /></a><a href={profile.merhouse} target="_blank" rel="noreferrer">Source & documentation <Arrow /></a><a href={profile.merhouseApi} target="_blank" rel="noreferrer">Backend target <Arrow /></a></div>
              <p className="muted">Deployed frontend and backend are <strong>probed, not monitored</strong>: both answered 200 on 30 November 2026, and the backend refuses non-API paths with 403 when re-checked on 2 December 2026 — open the frontend rather than the API root. Uptime is not guaranteed, so the local Docker Compose stack is the reproducible path; the repository README records the probe.</p>
            </div>
            <div className="project-side"><div className="architecture"><span>React / Vite</span><b>↓</b><span>REST API</span><b>↓</b><span>Spring Boot</span><b>↓</b><span>PostgreSQL</span></div><small>Web + Android shell · automated tests · CI quality gates</small></div>
          </article>

          <article className="project-feature project-feature-secondary">
            <div className="project-number">02</div>
            <div className="project-body">
              <div className="project-title-row"><div><p className="project-kicker">DISTRIBUTED SYSTEMS PROJECT</p><h3>EventFlow</h3></div><span className="pill">Kafka + AWS paths</span></div>
              <ul className="project-bullets">
                <li>Built two independently deployable Spring Boot microservices using Kafka, at-least-once processing, event-ID idempotency, retries, and dead-letter handling; deployed with Strimzi on Kubernetes, smoke-tested in-cluster.</li>
                <li>Implemented an AWS serverless variant using SQS, Lambda (Java 21), DynamoDB, S3, IAM, and Terraform. Validated locally with LocalStack: enforced IAM, durable idempotency; no production AWS deployment is claimed.</li>
              </ul>
              <div className="tag-row"><span>Java 25</span><span>Spring Boot 3.5</span><span>Kafka</span><span>Kubernetes</span><span>AWS</span><span>SQS</span><span>Lambda</span><span>DynamoDB</span><span>S3</span><span>Terraform</span><span>LocalStack</span><span>GitHub Actions</span></div>
              <div className="project-links"><a href={profile.eventflow} target="_blank" rel="noreferrer">Source & documentation <Arrow /></a></div>
              <p className="muted">AWS path validated locally with LocalStack and enforced IAM; duplicate delivery and durable idempotency are covered by integration validation and CI. No production AWS deployment is claimed.</p>
            </div>
            <div className="project-side"><div className="architecture"><span>Kafka path</span><b>↓</b><span>Spring services</span><b>↓</b><span>Kubernetes</span><b>↔</b><span>AWS path: SQS → Lambda → DynamoDB + S3</span></div><small>At-least-once processing · retries · dead letters · in-cluster and LocalStack CI verification</small></div>
          </article>

          <article className="project-feature project-feature-secondary">
            <div className="project-number">03</div>
            <div className="project-body">
              <div className="project-title-row"><div><p className="project-kicker">DATABASE & PERFORMANCE ENGINEERING</p><h3>QueryForge</h3></div><span className="pill">PostgreSQL performance</span></div>
              <p className="project-description">A Spring Boot service for reproducible PostgreSQL experiments across dataset scale, query plans, indexing, pagination, and concurrency. At 1M rows, a workload-shaped composite index reduced filtered-search p95 from 8.18 s to 130 ms at 10 req/s, recorded under the historical 10-connection configuration; both configurations were re-measured on 30 November 2026 at a 34–80× p95 improvement, and absolute latency is host-specific.</p>
              <div className="tag-row"><span>Java 25</span><span>Spring Boot 3.5.5</span><span>PostgreSQL 17</span><span>Docker</span><span>k6</span><span>EXPLAIN ANALYZE</span><span>Testcontainers</span><span>GitHub Actions</span></div>
              <div className="project-links"><a href={profile.queryforge} target="_blank" rel="noreferrer">Source, benchmarks & evidence <Arrow /></a></div>
              <p className="muted">Compared OFFSET and keyset pagination, index ordering, and workloads up to 200 concurrent users; EXPLAIN (ANALYZE, BUFFERS) identified the 10-connection pool as the next measured bottleneck.</p>
            </div>
            <div className="project-side"><div className="architecture"><span>REST API</span><b>↓</b><span>Spring Boot</span><b>↓</b><span>PostgreSQL</span><b>↕</b><span>k6 benchmarks</span></div><small>Dataset scaling · query plans · indexing · keyset pagination · concurrency experiments</small></div>
          </article>

          <article className="project-feature project-feature-secondary">
            <div className="project-number">04</div>
            <div className="project-body">
              <div className="project-title-row"><div><p className="project-kicker">FINANCIAL CORRECTNESS &amp; RELIABILITY</p><h3>Reconcile</h3></div><span className="pill">Payment reconciliation</span></div>
              <p className="project-description">A payments backend where correctness, auditability, and reconciliation are the product: a double-entry ledger whose invariants are enforced by the database, signed webhook ingestion over raw bytes with replay protection, and deterministic reconciliation of ledger-derived expectations against external settlement records across 50 subjects and all nine outcomes, byte for byte.</p>
              <div className="tag-row"><span>Java 25</span><span>Spring Boot</span><span>Spring Security</span><span>PostgreSQL 18</span><span>Flyway</span><span>Docker</span><span>GitHub Actions</span><span>Testcontainers</span></div>
              <div className="project-links"><a href={profile.reconcile} target="_blank" rel="noreferrer">Source &amp; documentation <Arrow /></a></div>
              <p className="muted">Verified by 354 tests (353 passed, 1 deliberately skipped, 0 failed), including idempotency under 32 concurrent retries. Validated prototype: not production-ready, not PCI compliant, and no real payment processing is claimed.</p>
            </div>
            <div className="project-side"><div className="architecture"><span>Payments API</span><b>↓</b><span>Double-entry ledger</span><b>↓</b><span>PostgreSQL 18</span><b>↕</b><span>Reconciliation engine</span></div><small>Database-enforced invariants · signed webhooks · idempotent APIs · append-only audit trail</small></div>
          </article>

          <article className="project-feature project-feature-secondary">
            <div className="project-number">05</div>
            <div className="project-body">
              <div className="project-title-row"><div><p className="project-kicker">LOCAL-FIRST TOOLING</p><h3>TicketsManage</h3></div><span className="pill">Ticket intelligence</span></div>
              <p className="project-description">A local-first ticket intelligence and staff-performance application. It collects ticket records through the dashboard's own Transcripts panel, classifies closing reasons deterministically, calculates staff points, routes uncertain wording to human review, and exports reports — all on the operator's own machine, with data, browser profile and backups staying local.</p>
              <div className="tag-row"><span>TypeScript</span><span>React / Vite</span><span>Express 5</span><span>SQLite</span><span>Vitest</span><span>Local-first</span></div>
              <div className="project-links"><a href={profile.ticketsmanage} target="_blank" rel="noreferrer">Source &amp; documentation <Arrow /></a></div>
              <p className="muted">215 Vitest tests across 18 files, with CI gating typecheck, tests and production build; three Playwright specs are written but not yet executed. Live classification is deterministic and returns an explicit fallback plus a review item rather than a guess — the local model is used only for offline evaluation, so no hybrid accuracy is claimed.</p>
            </div>
            <div className="project-side"><div className="architecture"><span>Browser profile</span><b>↓</b><span>Express 5 API</span><b>↓</b><span>SQLite</span><b>↕</b><span>Deterministic classifier</span></div><small>Local-only runtime · human review · exports · 215 tests in CI</small></div>
          </article>

          <div className="section-head work-subhead"><h2>More work.</h2><p>Other projects remain public for deeper technical review.</p></div>
          <div className="work-grid">
            <article className="work-card"><span className="card-index">06</span><h3>Chess Studio</h3><p>A Windows chess application with an MVC-inspired structure, Stockfish integration, packaged releases, and CI-driven builds.</p><a href={profile.chess} target="_blank" rel="noreferrer">Read the project repo <Arrow /></a></article>
            <article className="work-card"><span className="card-index">07</span><h3>Engineering Tooling</h3><p>A governed engineering-skill repository with catalog validation, mirror parity checks, documentation, and automation for AI-assisted development workflows.</p><a href={profile.skillsRepo} target="_blank" rel="noreferrer">Explore the tooling repo <Arrow /></a></article>
          </div>
        </section>

        <section className="section container achievements">
          <SectionLabel>02 · Academic achievement</SectionLabel>
          <div className="achievement-grid">
            <div><strong>#1</strong><span>Nationally in Computer Science across Faculties of Science, Egypt · 2026 graduate cohort</span></div>
            <div><strong>#2</strong><span>Mathematics at Cairo University · 2026 graduate cohort</span></div>
            <div><strong>#7</strong><span>Nationally in Mathematics across Faculties of Science, Egypt · 2026 graduate cohort</span></div>
          </div>
        </section>

        <section id="about" className="section section-alt">
          <div className="container about-grid">
            <div><SectionLabel>03 · About</SectionLabel><h2>Grounded in fundamentals. Comfortable crossing stacks.</h2></div>
            <div className="about-copy">
              <p>I am a backend developer most interested in building reliable backend and full-stack systems. Java and Spring Boot are my strongest backend tools, while my project work has also taken me through databases, frontend systems, Docker, CI, distributed systems, cloud infrastructure, and multiple supporting languages.</p>
              <p>I built EventFlow to study distributed event processing and also implemented a serverless AWS variant using SQS, Lambda, DynamoDB, S3, IAM, and Terraform. The AWS path was integration-tested locally with LocalStack under enforced IAM and automated in CI; I do not present it as a production AWS deployment.</p>
              <p>I built QueryForge to study database behavior rather than assume it: deterministic datasets, execution-plan analysis, workload-shaped indexes, pagination strategies, and concurrency experiments are all backed by reproducible measurements.</p>
              <p>I built Reconcile to treat financial correctness as an engineering problem: the invariants live in the database rather than in application code, and the reconciliation engine derives its expected side independently from the ledger so every comparison is genuinely two-sided.</p>
              <p>I also work across C# and other supporting languages alongside my Java background. C#/.NET is not presented as my primary production stack.</p>
              <div className="education"><span>CAIRO UNIVERSITY · FACULTY OF SCIENCE</span><strong>Bachelor of Science (B.Sc.) in Computer Science</strong><span>Oct 2021 - Jan 2026 · GPA 3.289 out of 5 · Very Good with Honors</span></div>
            </div>
          </div>
        </section>

        <section id="skills" className="section container">
          <SectionLabel>04 · Toolbox</SectionLabel>
          <div className="skills-grid">{skills.map(([title, items]) => <div className="skill-row" key={title}><span>{title}</span><strong>{items}</strong></div>)}</div>
        </section>



        <section id="contact" className="contact-section">
          <div className="container contact-inner"><div><SectionLabel>05 · Contact</SectionLabel><h2>Have a problem worth building?</h2><p>Based in El Basatin, Cairo, Egypt. I'm open to junior software engineering opportunities, internships, and serious engineering projects.</p></div><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <Arrow /></a></div>
        </section>
      </main>

      <footer className="footer container"><span>© {new Date().getFullYear()} {profile.name}</span><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={resumeUrl}>CV</a><a href={resumePdfUrl}>CV (PDF)</a><a href={`mailto:${profile.email}`}>Email</a></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
