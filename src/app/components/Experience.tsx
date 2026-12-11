import { Brain, Code2, GraduationCap, Leaf } from "lucide-react";
import { communityWork, coursework, education } from "../data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

const experience = [
  {
    icon: Brain,
    label: "AI & intelligent systems",
    title: "Grounding AI in practical applications",
    description:
      "Building cited retrieval with FixFlow and RAHBAR, and a multi-agent idea validator, Ideon, whose scorer I fine-tuned with QLoRA and evaluated against base and hosted models. Also computer vision for rice leaf disease and rental-car damage, and a vibration-based water leak detector on an ESP32.",
    tags: ["RAG & retrieval", "LLM fine-tuning", "Agents", "Computer vision", "Sensor ML"],
  },
  {
    icon: Code2,
    label: "Software & systems",
    title: "Building beyond the interface",
    description:
      "Shipping full-stack apps with FastAPI, Next.js, NestJS, Expo and Electron on PostgreSQL, Redis and MongoDB, with Docker, Kubernetes and CI. Building systems from fundamentals: custom data structures, Dijkstra routing, and concurrency with threads, semaphores and IPC.",
    tags: ["Full-stack applications", "Docker & Kubernetes", "Systems programming"],
  },
  {
    icon: Leaf,
    label: communityWork.label,
    title: communityWork.title,
    description: communityWork.description,
    tags: communityWork.tags,
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-title"
    >
      <div className="container experience-container">
        <SectionHeading
          id="experience-title"
          label="03 / Experience & education"
          title="Learning through building."
          tone="green"
          description="Project-based experience, software engineering foundations, and work beyond the classroom."
        />
        <div className="experience-timeline">
          <Reveal className="timeline-entry education-entry">
            <span className="timeline-dot" aria-hidden="true" />
            <article className="timeline-card education-card" id="education">
              <div className="timeline-top">
                <span className="small-icon">
                  <GraduationCap size={22} aria-hidden="true" />
                </span>
                <span className="eyebrow">EDUCATION</span>
                <span className="education-date">{education.date}</span>
              </div>
              <h3>{education.degree}</h3>
              <p className="institution">{education.institution}</p>
              <p>{education.institutionFull}</p>
              <div className="coursework">
                <h4>Academic foundations</h4>
                <ul className="tag-list">
                  {coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
          {experience.map(
            ({ icon: Icon, label, title, description, tags }, index) => (
              <Reveal
                key={title}
                className={`timeline-entry ${index % 2 === 0 ? "timeline-right" : "timeline-left"}`}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <article className="timeline-card">
                  <div className="timeline-top">
                    <span className="small-icon">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <span className="timeline-label">{label}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul className="tag-list">
                    {tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
