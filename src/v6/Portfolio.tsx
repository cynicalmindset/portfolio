import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUp, BriefcaseBusiness, ExternalLink, FileText, FolderOpen, GitPullRequest, Mail, Menu, Moon, Search, SlidersHorizontal, Sun, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { profile } from '../data';
import { education, experience, work } from './content';
import type { PortfolioProject } from './content';
import { OpenSource } from './OpenSource';
import { PortfolioExtras } from './PortfolioExtras';
import logo from './logo.jpg';
import portrait from '../v4/pfp.jpg';
import './portfolio.css';

const recentIds = ['mapmine', 'kairos', 'genkai'];
const recent = recentIds.flatMap((id) => work.filter((project) => project.id === id));
const earlier = work.filter((project) => !recentIds.includes(project.id));

function initialTheme() {
  const saved = localStorage.getItem('portfolio-v6-theme');
  return saved === 'dark' || (saved !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
}

function ProjectLinks({ project }: { project: PortfolioProject }) {
  return (
    <div className="p6-links">
      {project.rows.map(({ key, link }) => link && (
        <a key={key} href={link.href} className="p6-icon-link">
          {key === 'live:' ? <ExternalLink aria-hidden="true" /> : <FaGithub aria-hidden="true" />}
          {key === 'live:' ? 'Visit project' : 'View source'}
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ project, featured = false }: { project: PortfolioProject; featured?: boolean }) {
  return (
    <article className={featured ? 'p6-project p6-feature' : 'p6-project'} data-reveal>
      <div className="p6-project-copy">
        <div className="p6-project-top p6-label">
          <span>{featured ? 'Featured / ' : ''}{project.category}</span>
          <span>{project.status}</span>
        </div>
        <h3><a className="p6-project-detail-link" href={`?project=${encodeURIComponent(project.id)}`}>{project.name}</a></h3>
        <p>{project.desc}.</p>
        <ProjectLinks project={project} />
      </div>
      {project.thumbnail && (
        <div className="p6-project-image">
          <img src={project.thumbnail} alt={`${project.name} project preview`} loading={featured ? 'eager' : 'lazy'} decoding="async" />
        </div>
      )}
    </article>
  );
}

function ProjectDetail({ project }: { project: PortfolioProject }) {
  return (
    <article className="p6-detail">
      <header className="p6-detail-header">
        <a className="p6-icon-link p6-detail-back" href="./#work"><ArrowLeft aria-hidden="true" />All projects</a>
        <div className="p6-detail-meta p6-label"><span>{project.category}</span><span>{project.status}</span></div>
        <h1>{project.name}</h1>
        <p>{project.desc}.</p>
        <ProjectLinks project={project} />
      </header>
      {project.thumbnail && (
        <div className="p6-detail-preview">
          <img src={project.thumbnail} alt={`${project.name} project preview`} decoding="async" />
        </div>
      )}
      <section aria-labelledby="p6-project-build">
        <div className="p6-section-heading"><h2 id="p6-project-build">How it was built</h2></div>
        <div className="p6-detail-build">
          <p>{project.paragraph}</p>
          <dl>
            {project.specs.map(({ label, value }) => (
              <div key={label}><dt className="p6-label">{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>
    </article>
  );
}

function ProjectIndex() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const categories = [...new Set(work.map((project) => project.category))].sort();
  const term = query.trim().toLowerCase();
  const filtering = term !== '' || category !== '';
  const results = [...recent, ...earlier].filter((project) =>
    (!category || project.category === category) &&
    [project.name, project.category, project.desc].join(' ').toLowerCase().includes(term)
  );

  return (
    <section id="work" aria-labelledby="p6-work">
      <div className="p6-section-heading"><h2 id="p6-work">Projects</h2></div>
      <div className="p6-project-filters" role="search" aria-label="Project directory">
        <label>
          <span className="p6-label">Search</span>
          <span className="p6-field">
            <Search aria-hidden="true" />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" />
          </span>
        </label>
        <label>
          <span className="p6-label">Category</span>
          <span className="p6-field">
            <SlidersHorizontal aria-hidden="true" />
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">All categories</option>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </span>
        </label>
      </div>
      {filtering ? (
        results.length ? (
          <div className="p6-projects p6-filtered-projects">
            {results.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        ) : <p className="p6-empty" role="status">No projects match your search.</p>
      ) : (
        <>
          <ProjectCard project={recent[0]} featured />
          <div className="p6-projects p6-recent-projects">
            {recent.slice(1).map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
          <div className="p6-section-heading"><h3>More projects</h3></div>
          <div className="p6-projects">
            {earlier.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </>
      )}
    </section>
  );
}

function AffiliationRow({ company, logo, role, period, description }: typeof education) {
  return (
    <article className="p6-experience">
      <div className="p6-affiliation">
        <img src={logo} alt="" width="52" height="52" loading="lazy" decoding="async" />
        <div><h3>{company}</h3><p className="p6-label">{period}</p></div>
      </div>
      <div><strong>{role}</strong><p>{description}</p></div>
    </article>
  );
}

export function PortfolioV6() {
  const [dark, setDark] = useState(initialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const projectId = new URLSearchParams(window.location.search).get('project');
  const project = work.find((item) => item.id === projectId);
  const home = project ? './' : '';

  useEffect(() => {
    if (!project) return;
    const previousTitle = document.title;
    document.title = `${project.name} | ${profile.name}`;
    return () => { document.title = previousTitle; };
  }, [project]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    localStorage.setItem('portfolio-v6-theme', next ? 'dark' : 'light');
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !frame.current) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('p6-revealed');
        observer.unobserve(target);
      });
    }, { threshold: 0.12 });
    frame.current.querySelectorAll('[data-reveal], .p6-section-heading, .p6-org, .p6-experience, .p6-wordmark')
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="p6" id="top" data-theme={dark ? 'dark' : 'light'}>
      <a className="p6-skip" href="#main">Skip to content</a>
      <div className="p6-frame" ref={frame}>
        <header className="p6-header" onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}>
          <a className="p6-brand" href={`${home}#top`} aria-label="Yash Gupta, home">
            <img className="p6-mark" src={logo} alt="" width="44" height="44" /><span className="p6-brand-name">Yash Gupta</span>
          </a>
          <button className="p6-theme" type="button" aria-label="Dark mode" aria-pressed={dark} onClick={toggleTheme}>
            {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
          <button className="p6-menu-toggle" type="button" ref={menuButton}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}
            aria-controls="p6-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
          <nav id="p6-navigation" aria-label="Main navigation" data-open={menuOpen}>
            <a className="p6-icon-link" href={`${home}#work`} onClick={() => setMenuOpen(false)}><FolderOpen aria-hidden="true" />Work</a>
            <a className="p6-icon-link" href={`${home}#experience`} onClick={() => setMenuOpen(false)}><BriefcaseBusiness aria-hidden="true" />Experience</a>
            <a className="p6-icon-link" href={`${home}#open-source`} onClick={() => setMenuOpen(false)}><GitPullRequest aria-hidden="true" />Open source</a>
            <a className="p6-button p6-icon-link" href="#contact" onClick={() => setMenuOpen(false)}><Mail aria-hidden="true" />Contact</a>
          </nav>
        </header>
        <main id="main">
          {project ? <ProjectDetail project={project} /> : <>
          <section className="p6-hero" aria-labelledby="p6-name">
            <div className="p6-hero-top p6-label">
              <span>Software engineer · India</span><span>Portfolio / V6</span>
            </div>
            <h1 id="p6-name"><span>{profile.name}</span></h1>
            <div className="p6-intro">
              <p>I build software across <strong>systems, applications, and design.</strong></p>
              <div className="p6-availability">
                <span className="p6-label"><span className="p6-indicator" />Open to internships &amp; collaborations</span>
                <a className="p6-icon-link" href={profile.resumeUrl}><FileText aria-hidden="true" />View résumé</a>
              </div>
            </div>
          </section>
          <ProjectIndex />
          <section id="experience" aria-labelledby="p6-experience">
            <div className="p6-section-heading"><h2 id="p6-experience">Experience</h2></div>
            {experience.map((item) => <AffiliationRow key={item.company} {...item} />)}
          </section>
          <section id="education" aria-labelledby="p6-education">
            <div className="p6-section-heading"><h2 id="p6-education">Education</h2></div>
            <AffiliationRow {...education} />
          </section>
          <OpenSource />
          <section id="about" aria-labelledby="p6-about">
            <div className="p6-section-heading"><h2 id="p6-about">About me</h2></div>
            <div className="p6-about">
              <img src={portrait} alt="Yash Gupta" width="160" height="160" loading="lazy" />
              <div>
                <p>I’m a computer science student at KIIT and a former frontend engineering intern at Workik. I like understanding how systems work from first principles and turning ideas into working products.</p>
                <p>I’m exploring AI agents, distributed protocols, and interface design.</p>
                <div className="p6-links">
                  <a href={profile.leetcodeUrl}>LeetCode</a>
                  <a href={profile.codeforcesUrl}>Codeforces</a>
                </div>
              </div>
            </div>
          </section>
          </>}
        </main>
        <footer id="contact" className="p6-footer">
          <div className="p6-contact">
            <div>
              <h2>Let’s talk.</h2>
              <a className="p6-icon-link" href={`mailto:${profile.email}`}><Mail aria-hidden="true" /><span>{profile.email}</span></a>
            </div>
            <nav aria-label="Social links">
              <a className="p6-icon-link" href={profile.githubUrl}><FaGithub aria-hidden="true" />GitHub</a>
              <a className="p6-icon-link" href={profile.linkedinUrl}><FaLinkedin aria-hidden="true" />LinkedIn</a>
              <a className="p6-icon-link" href={profile.twitterUrl}><FaXTwitter aria-hidden="true" />X</a>
            </nav>
          </div>
          <div className="p6-footer-bar">
            <nav aria-label="Portfolio archive">
              <span className="p6-label">Archive</span>
              <a href="?version=v4">V4 Story</a><a href="?version=v3">V3 Retro</a>
            </nav>
            <a className="p6-icon-link" href="#top"><ArrowUp aria-hidden="true" />Back to top</a>
          </div>
          <PortfolioExtras />
          <div className="p6-wordmark" aria-hidden="true"><span>{profile.name}</span></div>
        </footer>
      </div>
    </div>
  );
}
