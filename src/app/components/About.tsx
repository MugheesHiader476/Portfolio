import { ArrowUpRight, Brain, Code2, MapPin } from "lucide-react";
import portrait from "../../assets/mughees.png";
import { profile } from "../data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          id="about-title"
          label="01 / A little about me"
          title="Curiosity, put into practice."
        />
        <div className="about-grid">
          <Reveal className="about-art">
            <div className="monogram-orbit">
              <div className="orbit-ring" aria-hidden="true" />
              <span className="orbit-node orbit-node-one" aria-hidden="true" />
              <span className="orbit-node orbit-node-two" aria-hidden="true" />
              <div className="monogram-core about-portrait-frame">
                <img
                  src={portrait}
                  alt={profile.name}
                  className="about-portrait"
                  width={1122}
                  height={1402}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="orbit-icon orbit-icon-code" aria-hidden="true">
                <Code2 size={23} />
              </span>
              <span className="orbit-icon orbit-icon-brain" aria-hidden="true">
                <Brain size={24} />
              </span>
            </div>
            <span className="location-label">
              <MapPin size={14} aria-hidden="true" /> Based in Pakistan
            </span>
          </Reveal>
          <Reveal delay={0.1} className="about-copy">
            <h3>
              Software foundations.
              <br />
              <span className="text-soft">An AI engineering mindset.</span>
            </h3>
            <p>
              I’m Mughees, a Software Engineering student at FAST–NUCES
              Islamabad, focused on AI engineering and practical intelligent
              systems.
            </p>
            <p>
              My work centres on retrieval: hybrid search over pgvector, answers
              with inspectable source quotations, and evaluation sets to
              measure them. I have hands-on fine-tuning experience too: I
              trained a QLoRA adapter on Qwen2.5 so Ideon’s scorer cites its
              evidence, then served it in Kubernetes. I also build computer
              vision apps, sensor-based ML like a water leak detector, and
              full-stack software, from FastAPI and Next.js to React Native.
            </p>
            <div className="focus-note">
              <span className="eyebrow">CURRENT FOCUS</span>
              <p>
                Building FixFlow: a private chat assistant that answers from your
                uploads, Gmail, Drive, GitHub and Slack, with cited sources.
              </p>
              <a href="#projects">
                Explore the project{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
