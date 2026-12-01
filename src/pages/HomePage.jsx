import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import CurryCompanion from "../components/CurryCompanion.jsx";
import Portrait from "../components/Portrait.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import WorkWall from "../components/WorkWall.jsx";
import { profile, projects, wallFilters } from "../data/portfolio.js";

function AtAGlance({ featuredCount }) {
  const published = profile.research.filter((paper) => paper.published).length;
  const withDemos = projects.filter((project) => project.wall.media).length;
  const items = [
    { value: "M.S. ’27", label: "ECE · Robotics & Control, UC San Diego" },
    {
      value: String(featuredCount),
      label: "robotics & AI internships",
      href: "#selected-experience",
    },
    {
      value: String(profile.research.length),
      label: `papers · ${published} published`,
      href: profile.scholar,
      external: true,
    },
    {
      value: String(projects.length),
      label: `projects · ${withDemos} with demos`,
      href: "#selected-work",
    },
  ];

  return (
    <dl className="at-a-glance" aria-label="At a glance">
      {items.map((item) => {
        const body = (
          <>
            <dt className="font-serif">{item.value}</dt>
            <dd>
              {item.label}
              {item.href ? <ArrowUpRight aria-hidden="true" /> : null}
            </dd>
          </>
        );
        return item.href ? (
          <a
            key={item.label}
            className="glance-item"
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
          >
            {body}
          </a>
        ) : (
          <div key={item.label} className="glance-item">
            {body}
          </div>
        );
      })}
    </dl>
  );
}

export default function HomePage({ onOpenProject }) {
  const featuredExperience = profile.experience.filter(
    (record) => record.featured
  );

  return (
    <main className="page-shell home-page" aria-labelledby="home-title">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            {profile.location}
          </p>
          <p className="hero-positioning">{profile.positioning}</p>
          <h1 id="home-title" tabIndex="-1" className="font-serif">
            {profile.tagline}
          </h1>
          <p className="hero-supporting">{profile.heroCopy}</p>
          <div className="hero-actions">
            <a href="#selected-work">
              Selected work <ArrowDownRight aria-hidden="true" />
            </a>
            <a href="#selected-experience">Experience</a>
          </div>
          <SocialLinks socials={profile.socials} />
        </div>
        <Portrait size="hero" />
      </section>

      <AtAGlance featuredCount={featuredExperience.length} />

      <section
        id="selected-work"
        className="selected-work"
        aria-labelledby="selected-work-title"
      >
        <div className="section-heading-row">
          <h2 id="selected-work-title">Selected work</h2>
          <p>{projects.length} projects</p>
        </div>
        <WorkWall
          projects={projects}
          filters={wallFilters}
          onOpenProject={onOpenProject}
        />
      </section>

      <section
        id="selected-experience"
        className="selected-experience"
        aria-labelledby="selected-experience-title"
      >
        <div className="section-heading-row">
          <h2 id="selected-experience-title">Selected experience</h2>
          <p>{featuredExperience.length} internships</p>
        </div>
        <div className="featured-experience-list">
          {featuredExperience.map((record) => (
            <article
              className="featured-experience-record"
              key={`${record.org}:${record.year}`}
            >
              <p className="featured-experience-date">{record.year}</p>
              <div className="featured-experience-identity">
                <h3 className="font-serif">
                  <a
                    href={record.website}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {record.org} <ArrowUpRight aria-hidden="true" />
                  </a>
                </h3>
                <p className="featured-experience-role">{record.role}</p>
                <p className="featured-experience-location">{record.location}</p>
              </div>
              <p className="featured-experience-note">{record.headline}</p>
            </article>
          ))}
        </div>
      </section>
      <CurryCompanion />
    </main>
  );
}
