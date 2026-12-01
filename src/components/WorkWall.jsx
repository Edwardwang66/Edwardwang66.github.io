import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { useMediaPreference } from "../hooks/useMediaPreference.js";
import SafeImage from "./SafeImage.jsx";

function CardMedia({ project, active, canPreview }) {
  const videoRef = useRef(null);
  const { media } = project.wall;
  const motion = media && media.kind !== "image";

  // Play on hover/focus only; never autoplay on load.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active && canPreview) video.play()?.catch?.(() => {});
    else video.pause();
  }, [active, canPreview]);

  if (!media) {
    return (
      <div className="wall-media wall-media-type" aria-hidden="true">
        <span className="font-serif">{project.wall.metric.value}</span>
      </div>
    );
  }

  return (
    <div className="wall-media" data-media-kind={media.kind}>
      {media.kind === "video" ? (
        <video
          ref={videoRef}
          src={media.src}
          poster={media.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : (
        <SafeImage
          src={media.kind === "gif" && active && canPreview ? media.src : media.poster ?? media.src}
          alt=""
          width={16}
          height={10}
          loading="lazy"
          style={{ objectPosition: media.position ?? "center" }}
          fallbackLabel={`${project.title} preview unavailable`}
        />
      )}
      {motion ? (
        <span className="wall-play-hint" aria-hidden="true">
          <Play /> {canPreview ? "Hover to play" : "Open to watch"}
        </span>
      ) : null}
    </div>
  );
}

function WallCard({ project, onOpenProject, canPreview }) {
  const [active, setActive] = useState(false);
  const { wall } = project;
  return (
    <article
      className="wall-card"
      data-wall-card
      data-project-id={project.id}
      data-span={wall.span ?? 1}
      data-active={active || undefined}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
    >
      <a
        className="wall-card-link"
        href={`#project-${project.id}`}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        onClick={(event) => {
          event.preventDefault();
          onOpenProject(project);
        }}
      >
        <CardMedia project={project} active={active} canPreview={canPreview} />
        <div className="wall-copy">
          <p className="wall-eyebrow">
            <span>{project.no}</span>
            <span>{project.status ?? project.year}</span>
          </p>
          <h3 className="font-serif">{project.title}</h3>
          <p className="wall-blurb">{wall.blurb}</p>
          <p className="wall-metric">
            <strong className="font-serif">{wall.metric.value}</strong>
            <span>{wall.metric.label}</span>
          </p>
          <span className="wall-open">
            Open project <ArrowUpRight aria-hidden="true" />
          </span>
        </div>
      </a>
    </article>
  );
}

export default function WorkWall({ projects, filters, onOpenProject }) {
  const [filter, setFilter] = useState("all");
  const reducedMotion = useMediaPreference("(prefers-reduced-motion: reduce)");
  const canHover = useMediaPreference("(hover: hover)");
  const canPreview = canHover && !reducedMotion;
  const visible = projects.filter(
    (project) => filter === "all" || project.wall.groups.includes(filter)
  );

  return (
    <div className="work-wall">
      <div className="wall-filters" role="group" aria-label="Filter projects">
        {filters.map((option) => {
          const count =
            option.id === "all"
              ? projects.length
              : projects.filter((project) => project.wall.groups.includes(option.id)).length;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label} <span>{count}</span>
            </button>
          );
        })}
      </div>
      <div className="wall-grid" data-filter={filter}>
        {visible.map((project) => (
          <WallCard
            key={project.id}
            project={project}
            onOpenProject={onOpenProject}
            canPreview={canPreview}
          />
        ))}
      </div>
    </div>
  );
}
